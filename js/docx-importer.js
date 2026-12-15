/**
 * 純前端零外部依賴 OOXML Word (.docx) 上傳解析引擎
 * - 完整支援 ZIP STORE (method 0) 與 DEFLATE (method 8，使用瀏覽器原生 DecompressionStream)
 * - 支援精準還原本網站匯出的 .docx（標題、組員、9 章 27 欄位、內嵌圖片、圖說、參考來源與 10 項檢核）
 * - 支援外部 Microsoft Word / Google Docs 另存之 .docx（含段落、標題階層、表格與圖片智慧對應）
 * - 純前端離線可執行，適合直接部署於 GitHub Pages
 */

(function () {
  // ===================== ZERO-DEPENDENCY ZIP READER =====================
  async function inflateRaw(compressedBytes) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('您的瀏覽器版本不支援原生 DEFLATE 解壓縮，請改用最新版 Chrome / Edge / Safari / Firefox。');
    }
    const ds = new DecompressionStream('deflate-raw');
    const stream = new Blob([compressedBytes]).stream().pipeThrough(ds);
    const ab = await new Response(stream).arrayBuffer();
    return new Uint8Array(ab);
  }

  function findEocdOffset(view) {
    const minOff = Math.max(0, view.byteLength - 65557);
    for (let i = view.byteLength - 22; i >= minOff; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        return i;
      }
    }
    return -1;
  }

  async function unzipDocx(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    if (bytes.length < 22 || view.getUint32(0, true) !== 0x04034b50) {
      throw new Error('檔案不是有效的 .docx（OOXML ZIP）格式。若為舊版 .doc，請先在 Word 另存為 .docx。');
    }

    const eocdOff = findEocdOffset(view);
    if (eocdOff < 0) {
      throw new Error('無法讀取 .docx 檔案目錄（檔案可能已損毀或受密碼保護）。');
    }

    const totalEntries = view.getUint16(eocdOff + 10, true);
    const cdOffset = view.getUint32(eocdOff + 16, true);
    const decoder = new TextDecoder('utf-8');
    const files = new Map();

    let pos = cdOffset;
    for (let i = 0; i < totalEntries && pos + 46 <= bytes.length; i++) {
      if (view.getUint32(pos, true) !== 0x02014b50) break;
      const method = view.getUint16(pos + 10, true);
      const compSize = view.getUint32(pos + 20, true);
      const nameLen = view.getUint16(pos + 28, true);
      const extraLen = view.getUint16(pos + 30, true);
      const commentLen = view.getUint16(pos + 32, true);
      const localHeaderOff = view.getUint32(pos + 42, true);
      const name = decoder.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
      pos += 46 + nameLen + extraLen + commentLen;

      if (name.endsWith('/')) continue;
      if (localHeaderOff + 30 > bytes.length) continue;
      if (view.getUint32(localHeaderOff, true) !== 0x04034b50) continue;

      const lhNameLen = view.getUint16(localHeaderOff + 26, true);
      const lhExtraLen = view.getUint16(localHeaderOff + 28, true);
      const dataStart = localHeaderOff + 30 + lhNameLen + lhExtraLen;
      const compSlice = bytes.subarray(dataStart, dataStart + compSize);

      let outBytes;
      if (method === 0) {
        outBytes = compSlice;
      } else if (method === 8) {
        outBytes = await inflateRaw(compSlice);
      } else {
        continue;
      }
      files.set(name.replace(/\\/g, '/'), outBytes);
    }

    return files;
  }

  // ===================== IMAGE COMPRESSION HELPER =====================
  function bytesToBase64(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function guessImageMime(path) {
    const low = path.toLowerCase();
    if (low.endsWith('.png')) return 'image/png';
    if (low.endsWith('.gif')) return 'image/gif';
    if (low.endsWith('.webp')) return 'image/webp';
    if (low.endsWith('.bmp')) return 'image/bmp';
    return 'image/jpeg';
  }

  function compressImageDataUrl(rawDataUrl, maxW = 900) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(1, maxW / (img.naturalWidth || 1));
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const cv = document.createElement('canvas');
          cv.width = w;
          cv.height = h;
          const ctx = cv.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          resolve(cv.toDataURL('image/jpeg', 0.8));
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.onerror = () => resolve(null);
      img.src = rawDataUrl;
    });
  }

  // ===================== XML EXTRACTION =====================
  function extractParagraphText(pEl) {
    let out = '';
    const walker = (node) => {
      for (const child of node.childNodes) {
        if (child.nodeType !== 1) continue;
        const ln = child.localName;
        if (ln === 't') {
          out += child.textContent || '';
        } else if (ln === 'br' || ln === 'cr') {
          out += '\n';
        } else if (ln === 'tab') {
          out += '\t';
        } else if (ln !== 'pPr' && ln !== 'rPr' && ln !== 'drawing' && ln !== 'pict') {
          walker(child);
        }
      }
    };
    walker(pEl);
    return out;
  }

  function extractParagraphEmbeds(pEl) {
    const rIds = [];
    const all = pEl.getElementsByTagName('*');
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      if (el.localName === 'blip') {
        const rid = el.getAttribute('r:embed') || el.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'embed');
        if (rid) rIds.push(rid);
      }
    }
    return rIds;
  }

  function getParagraphStyle(pEl) {
    const all = pEl.getElementsByTagName('*');
    let styleId = '';
    let isBold = false;
    let maxSz = 0;
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      if (el.localName === 'pStyle') {
        styleId = el.getAttribute('w:val') || el.getAttribute('val') || '';
      } else if (el.localName === 'b') {
        const v = el.getAttribute('w:val') || el.getAttribute('val');
        if (v !== '0' && v !== 'false') isBold = true;
      } else if (el.localName === 'sz') {
        const v = parseInt(el.getAttribute('w:val') || el.getAttribute('val') || '0', 10);
        if (v > maxSz) maxSz = v;
      }
    }
    return { styleId, isBold, maxSz };
  }

  function parseRelsXml(xmlText) {
    const map = new Map();
    if (!xmlText) return map;
    const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
    const rels = doc.getElementsByTagName('*');
    for (let i = 0; i < rels.length; i++) {
      const el = rels[i];
      if (el.localName === 'Relationship') {
        const id = el.getAttribute('Id');
        const target = el.getAttribute('Target');
        if (id && target) map.set(id, target);
      }
    }
    return map;
  }

  // ===================== CHAPTER & FIELD KEYWORD MAPS =====================
  const CHAPTER_HINTS = {
    concept: ['遊戲概念', '概念定位', '核心概念', '遊戲簡介', '企劃概念', 'game concept', 'overview'],
    audience: ['類型與目標玩家', '遊戲類型', '目標玩家', '目標客群', '受眾分析', '市場定位', 'target audience', 'genre'],
    world: ['遊戲世界觀', '世界觀', '背景故事', '故事背景', '劇情設定', '世界設定', 'world', 'story', 'lore'],
    core: ['核心玩法', '玩法設計', '遊戲玩法', '核心機制', 'gameplay', 'core mechanics'],
    rules: ['遊戲規則', '系統規則', '數值規則', '判定規則', 'rules'],
    flow: ['遊戲流程', '遊玩流程', '狀態流程', '流程圖', '介面流程', 'game flow', 'user flow'],
    characters: ['角色設定', '角色設計', '人物設定', '主角設定', '敵人設定', 'character', 'npc'],
    art: ['美術設定', '視覺方向', '美術風格', '美術設定與視覺方向', 'art style', 'visual'],
    levels: ['關卡設計', '代表關卡', '地圖設計', '關卡流程', '關卡草圖', 'level design', 'stage']
  };

  const FIELD_HINTS = {
    c01_pitch: ['一句話概念', '高概念', '遊戲概述', '遊戲簡介', '故事大綱', 'high concept', 'elevator pitch', 'pitch'],
    c01_usp: ['核心體驗', '取捨特色', '遊戲特色', '賣點', '差異化', 'usp', 'unique selling'],
    c01_scope: ['平台與企劃範圍', '企劃範圍', '開發平台', '開發規模', '製作範圍', 'platform', 'scope'],

    c02_genre: ['四軸類型', '遊戲類型', '類型與視角', '分類', 'genre'],
    c02_player: ['目標玩家', '遊玩情境', '目標客群', '受眾', 'player', 'audience'],
    c02_align: ['設計如何配合', '客群對齊', '迎合玩家', '降低門檻'],

    c03_setting: ['時代、場域', '世界場域', '舞台背景', '故事舞台', '視覺氛圍', 'setting'],
    c03_worldrules: ['支持玩法的世界規則', '世界規則', '世界法則', '特殊規則'],
    c03_conflict: ['核心衝突', '推進動機', '主要危機', '背景衝突', 'conflict'],

    c04_verbs: ['主要行動', '核心動詞', '玩家動作', '操作動詞', 'verbs', 'actions'],
    c04_loop: ['核心循環', '30 秒', '30秒', '微循環', '閉環', 'core loop'],
    c04_choice: ['有意義的選擇', '風險回報', '策略取捨', '資源取捨', 'risk'],

    c05_interaction: ['行動條件與結果', '互動規則', 'when / if', 'when/if', '觸發條件', '機制規則'],
    c05_winlose: ['勝利、失敗', '勝負條件', '勝利條件', '失敗條件', '衝突優先級', 'win', 'lose'],
    c05_retry: ['失誤、重試', '死亡懲罰', '重試', '狀態重設', '容錯', 'retry'],

    c06_stages: ['主要階段與轉換', '大流程', '遊戲階段', '主流程', 'flow'],
    c06_branches: ['關鍵分支', '暫停與退出', '分支條件', '例外流程'],
    c06_replay: ['重試、重玩', '結束體驗', '重玩價值', 'replay'],

    c07_identity: ['主角身分', '定位與目標', '主角設定', '角色簡介', 'protagonist'],
    c07_ability: ['行為、能力與限制', '角色能力', '能力與限制', '技能與弱點', 'ability'],
    c07_relations: ['角色關係', '敵人與視覺剪影', 'npc', '敵人設定', '剪影'],

    c08_style: ['風格、視角', '視覺關鍵詞', '美術風格', '畫風', 'art style'],
    c08_color: ['60-30-10', '配色計畫', '配色', '色彩計畫', '色票', 'color'],
    c08_ui: ['動作狀態', '雙重訊號', '介面層級', 'hud', 'ui', '介面'],

    c09_meta: ['關卡資料', '設計目的', '起承轉合', '關卡目標', '代表關卡'],
    c09_map: ['地圖動線', '岔路取捨', '存檔回退', '空間配置', '動線'],
    c09_challenge: ['挑戰、零文字線索', '視覺引導', '機關挑戰', '難度曲線', '應對方式']
  };

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\s　■●◆▶▪・:：\-—–|_【】\[\]（）()]+/g, '');
  }

  function matchChapterHeading(text, chapters, styleInfo) {
    const trimmed = text.trim();
    if (!trimmed || trimmed.length > 60) return null;

    // Exact GDD Studio format: "01｜遊戲概念" or "CH 01 遊戲概念"
    const numMatch = trimmed.match(/^(?:ch\s*|第\s*)?0?([1-9])(?:\s*[｜|、.．章:\s])(.+)$/i);
    if (numMatch) {
      const idx = parseInt(numMatch[1], 10) - 1;
      if (chapters[idx]) {
        const rest = norm(numMatch[2]);
        const hints = [chapters[idx].title, ...(CHAPTER_HINTS[chapters[idx].id] || [])];
        if (hints.some(h => rest.includes(norm(h)) || norm(h).includes(rest))) {
          return chapters[idx];
        }
      }
    }

    // Chinese numeral headings: "一、遊戲概念" ... "九、關卡設計"
    const zhNums = '一二三四五六七八九';
    const zhMatch = trimmed.match(/^第?([一二三四五六七八九])[、.．章\s｜|:：]+(.+)$/);
    if (zhMatch) {
      const idx = zhNums.indexOf(zhMatch[1]);
      if (idx >= 0 && chapters[idx]) {
        const rest = norm(zhMatch[2]);
        const hints = [chapters[idx].title, ...(CHAPTER_HINTS[chapters[idx].id] || [])];
        if (hints.some(h => rest.includes(norm(h)) || norm(h).includes(rest))) {
          return chapters[idx];
        }
      }
    }

    // Heading style or bold/large line matching chapter keywords
    const looksHeading = /heading|title|標題/i.test(styleInfo.styleId) || styleInfo.isBold || styleInfo.maxSz >= 25 || trimmed.length <= 24;
    if (looksHeading) {
      const n = norm(trimmed);
      for (const ch of chapters) {
        const hints = [ch.title, ...(CHAPTER_HINTS[ch.id] || [])];
        for (const h of hints) {
          const nh = norm(h);
          if (nh.length >= 2 && (n === nh || n.includes(nh))) {
            return ch;
          }
        }
      }
    }
    return null;
  }

  function matchFieldHeading(text, chapters, currentChapter, styleInfo) {
    const trimmed = text.trim();
    if (!trimmed) return null;

    // Strip only explicit leading bullet or list marker (preserve "60-30-10"!)
    const clean = trimmed
      .replace(/^[■●◆▪▶•]\s*/, '')
      .replace(/^(?:\d+[.、)）]|[一二三四五六七八九][、.）)])\s*/, '')
      .trim();
    const nClean = norm(clean);
    if (!nClean) return null;

    // 1. Exact label match (highest priority — handles GDD Studio exported .docx 100%)
    for (const ch of chapters) {
      for (const f of ch.fields) {
        if (nClean === norm(f.label)) {
          return { chapter: ch, field: f, inlineValue: '' };
        }
      }
    }

    // Check inline "欄位名稱：內容" format (allow long body values after the colon!)
    const colonMatch = clean.match(/^([^：:]{2,28})[：:]\s*(.+)$/);
    if (!colonMatch && trimmed.length > 48) return null;
    // Standalone body sentences ending with Chinese/English sentence punctuation are body text, not headings
    if (!colonMatch && /[。！？!?]$/.test(clean)) return null;

    const probeText = colonMatch ? colonMatch[1] : clean;
    const inlineValue = colonMatch ? colonMatch[2].trim() : '';
    const nProbe = norm(probeText);

    const looksLabel = Boolean(colonMatch) || /^■/.test(trimmed) || /heading|標題/i.test(styleInfo.styleId) || styleInfo.isBold || trimmed.length <= 20;
    if (!looksLabel) return null;

    // 2. Search within current chapter first, then all chapters
    const searchOrder = currentChapter
      ? [currentChapter, ...chapters.filter(c => c.id !== currentChapter.id)]
      : chapters;

    for (const ch of searchOrder) {
      for (const f of ch.fields) {
        const hints = [f.label, ...(FIELD_HINTS[f.key] || [])];
        for (const h of hints) {
          const nh = norm(h);
          if (nh.length >= 2 && (nProbe === nh || nProbe.includes(nh) || (nProbe.length >= 3 && nh.includes(nProbe)))) {
            return { chapter: ch, field: f, inlineValue };
          }
        }
      }
    }
    return null;
  }

  function isPlaceholder(text) {
    const t = text.trim();
    return !t || t === '（尚未填寫）' || t === '(尚未填寫)' || t === '（無）' || t === '(無)' || t === '無';
  }

  // ===================== PUBLIC DOCX IMPORTER =====================
  window.GDDDocxImporter = {
    async parseDocxFile(file, chapters, checklist) {
      const ab = await file.arrayBuffer();
      const zipFiles = await unzipDocx(ab);

      const docXmlBytes = zipFiles.get('word/document.xml');
      if (!docXmlBytes) {
        throw new Error('找不到 word/document.xml，檔案可能不是標準的 Word（.docx）文件。');
      }

      const decoder = new TextDecoder('utf-8');
      const docXmlText = decoder.decode(docXmlBytes);
      const relsBytes = zipFiles.get('word/_rels/document.xml.rels');
      const relsMap = parseRelsXml(relsBytes ? decoder.decode(relsBytes) : '');

      const xmlDoc = new DOMParser().parseFromString(docXmlText, 'application/xml');
      if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
        throw new Error('Word XML 結構解析失敗，請確認檔案未受損。');
      }

      // Extract media bytes & compress to web-safe JPEG dataUrls
      const imageCache = new Map(); // rId -> { dataUrl, name }
      for (const [rId, target] of relsMap.entries()) {
        if (!/media\//i.test(target)) continue;
        const cleanTarget = target.replace(/^\/+/, '');
        const fullPath = cleanTarget.startsWith('word/') ? cleanTarget : `word/${cleanTarget}`;
        const rawBytes = zipFiles.get(fullPath);
        if (!rawBytes || rawBytes.length === 0) continue;
        const mime = guessImageMime(fullPath);
        const rawDataUrl = `data:${mime};base64,${bytesToBase64(rawBytes)}`;
        const compressed = await compressImageDataUrl(rawDataUrl, 900);
        if (compressed) {
          const fname = fullPath.split('/').pop() || 'word_image.jpg';
          imageCache.set(rId, { dataUrl: compressed, name: fname });
        }
      }

      // Walk body direct children (paragraphs + tables)
      const bodyEl = xmlDoc.getElementsByTagName('*');
      let bodyNode = null;
      for (let i = 0; i < bodyEl.length; i++) {
        if (bodyEl[i].localName === 'body') { bodyNode = bodyEl[i]; break; }
      }
      if (!bodyNode) {
        throw new Error('找不到文件主體內容（w:body）。');
      }

      const result = {
        fileName: file.name,
        gameTitle: '',
        team: '',
        fields: {},
        references: '',
        images: {},
        checked: [],
        unmappedParagraphs: [],
        stats: {
          totalParagraphs: 0,
          matchedFieldCount: 0,
          imageCount: 0,
          checkedCount: 0,
          isRoundTrip: false
        }
      };

      const appendField = (key, text) => {
        if (isPlaceholder(text)) return;
        result.fields[key] = result.fields[key] ? `${result.fields[key]}\n${text}` : text;
      };

      const addChapterImage = (chId, imgObj, caption) => {
        if (!result.images[chId]) result.images[chId] = [];
        // Keep max 4 images per chapter to protect localStorage
        if (result.images[chId].length >= 4) return;
        result.images[chId].push({
          dataUrl: imgObj.dataUrl,
          caption: caption || imgObj.name || 'Word 匯入圖片',
          name: imgObj.name || 'word_image.jpg'
        });
        result.stats.imageCount++;
      };

      let currentChapter = null;
      let currentFieldKey = null;
      let inReferences = false;
      let inChecklist = false;
      let pendingImage = null; // { chId, imgObj } waiting to see if next line is caption "圖 XX-1：..."

      const flushPendingImage = () => {
        if (pendingImage) {
          addChapterImage(pendingImage.chId, pendingImage.imgObj, pendingImage.imgObj.name);
          pendingImage = null;
        }
      };

      const processTextLine = (rawText, styleInfo, embeddedRids = []) => {
        const text = rawText.trim();

        // Handle embedded images in this paragraph
        if (embeddedRids.length > 0) {
          flushPendingImage();
          const targetChId = (currentChapter && currentChapter.id) || 'concept';
          embeddedRids.forEach((rid, idx) => {
            const imgObj = imageCache.get(rid);
            if (!imgObj) return;
            if (idx === embeddedRids.length - 1 && !text) {
              pendingImage = { chId: targetChId, imgObj };
            } else {
              addChapterImage(targetChId, imgObj, text || imgObj.name);
            }
          });
          if (!text) return;
        }

        if (!text) return;
        result.stats.totalParagraphs++;

        // Image caption right after an embedded image (e.g. "圖 01-1：xxx")
        if (pendingImage) {
          const capMatch = text.match(/^圖\s*[\d\-]+\s*[：:]\s*(.+)$/);
          if (capMatch || text.length <= 45) {
            addChapterImage(pendingImage.chId, pendingImage.imgObj, capMatch ? capMatch[1].trim() : text);
            pendingImage = null;
            return;
          }
          flushPendingImage();
        }

        // Detect cover title ("XXX — 遊戲企劃書（GDD）" or first prominent title)
        if (!result.gameTitle && !currentChapter) {
          const rtTitle = text.match(/^(.+?)\s*[—\-–]\s*遊戲企劃書(?:（GDD）|\(GDD\))?$/i);
          if (rtTitle) {
            result.gameTitle = rtTitle[1].trim();
            result.stats.isRoundTrip = true;
            return;
          }
          const titlePrefix = text.match(/^(?:遊戲名稱|專題名稱|作品名稱|企劃名稱)[：:]\s*(.+)$/);
          if (titlePrefix) {
            result.gameTitle = titlePrefix[1].trim();
            return;
          }
          if (/title|heading1|標題/i.test(styleInfo.styleId) || styleInfo.maxSz >= 30) {
            result.gameTitle = text.replace(/遊戲企劃書.*$/, '').trim() || text;
            return;
          }
        }

        // Detect team metadata line ("組員：xxx ｜ 匯出日期：...")
        if (!result.team && !currentChapter) {
          const teamMeta = text.match(/^(?:組員|作者|製作團隊|開發團隊|組別)[：:]\s*([^｜|]+)/);
          if (teamMeta) {
            const candidate = teamMeta[1].trim();
            if (candidate && candidate !== '未填寫') result.team = candidate;
            return;
          }
        }

        // Detect References section
        if (/^(?:參考來源與待確認事項|參考來源|參考資料|待確認事項|備註與來源)$/.test(text.replace(/^[■●#\d一二三四五六七八九十.、\s]+/, ''))) {
          inReferences = true;
          inChecklist = false;
          currentChapter = null;
          currentFieldKey = null;
          return;
        }

        // Detect Self-Checklist section
        if (/交稿前.*自我檢核|自我檢核表|定稿自我檢核/.test(text) && text.length <= 36) {
          inChecklist = true;
          inReferences = false;
          currentChapter = null;
          currentFieldKey = null;
          return;
        }

        // Detect explicit field marker ("■ ...") or exact/inline field heading BEFORE chapter heading
        const isExplicitField = /^■/.test(text) || /^[^：:]{2,28}[：:]\s*.+$/.test(text);
        if (isExplicitField) {
          const matchedFldFirst = matchFieldHeading(text, chapters, currentChapter, styleInfo);
          if (matchedFldFirst) {
            currentChapter = matchedFldFirst.chapter;
            currentFieldKey = matchedFldFirst.field.key;
            inReferences = false;
            inChecklist = false;
            if (matchedFldFirst.inlineValue) {
              appendField(currentFieldKey, matchedFldFirst.inlineValue);
            }
            return;
          }
        }

        // Detect Chapter heading
        const matchedCh = matchChapterHeading(text, chapters, styleInfo);
        if (matchedCh) {
          currentChapter = matchedCh;
          currentFieldKey = null;
          inReferences = false;
          inChecklist = false;
          return;
        }

        // Detect Field heading (standalone sub-heading without colon)
        const matchedFld = matchFieldHeading(text, chapters, currentChapter, styleInfo);
        if (matchedFld) {
          currentChapter = matchedFld.chapter;
          currentFieldKey = matchedFld.field.key;
          inReferences = false;
          inChecklist = false;
          if (matchedFld.inlineValue) {
            appendField(currentFieldKey, matchedFld.inlineValue);
          }
          return;
        }

        // Route body paragraph to current active slot
        if (inReferences) {
          if (!isPlaceholder(text)) {
            result.references = result.references ? `${result.references}\n${text}` : text;
          }
          return;
        }
        if (inChecklist) return;

        if (currentFieldKey) {
          appendField(currentFieldKey, text);
          return;
        }

        if (currentChapter) {
          // Chapter matched without explicit sub-field heading -> place in first field of this chapter
          const firstKey = currentChapter.fields[0].key;
          appendField(firstKey, text);
          return;
        }

        // Unmapped paragraph before any heading
        if (!isPlaceholder(text)) {
          result.unmappedParagraphs.push(text);
        }
      };

      const processTable = (tblEl) => {
        flushPendingImage();
        const rows = [];
        for (const child of tblEl.childNodes) {
          if (child.nodeType === 1 && child.localName === 'tr') rows.push(child);
        }

        for (const tr of rows) {
          const cells = [];
          for (const td of tr.childNodes) {
            if (td.nodeType !== 1 || td.localName !== 'tc') continue;
            const pTexts = [];
            const rIds = [];
            const ps = td.getElementsByTagName('*');
            for (let i = 0; i < ps.length; i++) {
              if (ps[i].localName === 'p') {
                const pt = extractParagraphText(ps[i]).trim();
                if (pt) pTexts.push(pt);
                rIds.push(...extractParagraphEmbeds(ps[i]));
              }
            }
            cells.push({ text: pTexts.join('\n').trim(), rIds });
          }
          if (cells.length === 0) continue;

          // Checklist table detection (exported by GDD Studio)
          if (inChecklist && cells.length >= 2) {
            const statusTxt = cells[0].text;
            const descTxt = cells[1].text;
            if (/☑|✓|✔|已過關|完成/.test(statusTxt)) {
              const found = checklist.find(it => descTxt.includes(it.title));
              if (found && !result.checked.includes(found.id)) {
                result.checked.push(found.id);
              }
            }
            continue;
          }

          // Two-column key-value table (common in student Word GDD templates!)
          if (cells.length === 2 && cells[0].text && cells[1].text) {
            const kTxt = cells[0].text;
            const vTxt = cells[1].text;
            if (/^(?:遊戲名稱|專題名稱|作品名稱|片名)$/.test(kTxt)) {
              if (!result.gameTitle) result.gameTitle = vTxt;
              continue;
            }
            if (/^(?:組員|作者|製作團隊|開發團隊|組別)$/.test(kTxt)) {
              if (!result.team) result.team = vTxt;
              continue;
            }
            const mf = matchFieldHeading(kTxt, chapters, currentChapter, { styleId: '', isBold: true, maxSz: 22 });
            if (mf) {
              currentChapter = mf.chapter;
              currentFieldKey = mf.field.key;
              appendField(mf.field.key, vTxt);
              cells[1].rIds.forEach(rid => {
                const imgObj = imageCache.get(rid);
                if (imgObj) addChapterImage(mf.chapter.id, imgObj, `${mf.field.label} 附圖`);
              });
              continue;
            }
            const mc = matchChapterHeading(kTxt, chapters, { styleId: '', isBold: true, maxSz: 24 });
            if (mc) {
              currentChapter = mc;
              appendField(mc.fields[0].key, vTxt);
              cells[1].rIds.forEach(rid => {
                const imgObj = imageCache.get(rid);
                if (imgObj) addChapterImage(mc.id, imgObj, `${mc.title} 附圖`);
              });
              continue;
            }
          }

          // Fallback: treat row text as structured line under active field/chapter
          const joined = cells.map(c => c.text).filter(Boolean).join('｜');
          const allRids = cells.flatMap(c => c.rIds);
          if (joined || allRids.length > 0) {
            processTextLine(joined, { styleId: '', isBold: false, maxSz: 20 }, allRids);
          }
        }
      };

      for (const child of bodyNode.childNodes) {
        if (child.nodeType !== 1) continue;
        if (child.localName === 'p') {
          const text = extractParagraphText(child);
          const styleInfo = getParagraphStyle(child);
          const rIds = extractParagraphEmbeds(child);
          processTextLine(text, styleInfo, rIds);
        } else if (child.localName === 'tbl') {
          processTable(child);
        }
      }
      flushPendingImage();

      // Fallback gameTitle from filename if none detected inside document
      if (!result.gameTitle) {
        result.gameTitle = file.name
          .replace(/\.docx$/i, '')
          .replace(/_?遊戲企劃書$/, '')
          .trim() || '匯入的遊戲企劃書';
      }

      // Compute final stats
      result.stats.matchedFieldCount = Object.values(result.fields).filter(v => v && v.trim()).length;
      result.stats.checkedCount = result.checked.length;

      return result;
    }
  };
})();
