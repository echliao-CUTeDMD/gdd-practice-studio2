/**
 * 純前端零外部依賴 OOXML Word (.docx) 匯出引擎
 * - 完整支援繁體中文（微軟正黑體 Microsoft JhengHei）與 A4 專業排版
 * - 支援內嵌每章上傳／手繪草圖／示範圖片與圖說
 * - 支援離線開啟 index.html 與 GitHub Pages，不依賴任何外部 CDN
 */

(function () {
  // ===================== CRC-32 & MINIMAL ZIP (STORE) =====================
  const CRC_TABLE = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    CRC_TABLE[i] = c >>> 0;
  }

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function utf8Bytes(str) {
    return new TextEncoder().encode(str);
  }

  function buildZipBlob(entries) {
    // entries: [{ name: string, data: Uint8Array }]
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
      const nameBytes = utf8Bytes(entry.name);
      const data = entry.data;
      const crc = crc32(data);
      const size = data.length;

      // Local file header (30 bytes + name)
      const lh = new ArrayBuffer(30 + nameBytes.length);
      const lv = new DataView(lh);
      lv.setUint32(0, 0x04034b50, true); // signature
      lv.setUint16(4, 20, true);         // version needed
      lv.setUint16(6, 0x0800, true);     // UTF-8 filename flag
      lv.setUint16(8, 0, true);          // method: STORE
      lv.setUint16(10, 0, true);         // mod time
      lv.setUint16(12, 0x5421, true);    // mod date
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      new Uint8Array(lh, 30).set(nameBytes);

      localParts.push(new Uint8Array(lh), data);

      // Central directory header (46 bytes + name)
      const ch = new ArrayBuffer(46 + nameBytes.length);
      const cv = new DataView(ch);
      cv.setUint32(0, 0x02014b50, true); // signature
      cv.setUint16(4, 20, true);         // version made by
      cv.setUint16(6, 20, true);         // version needed
      cv.setUint16(8, 0x0800, true);     // UTF-8 flag
      cv.setUint16(10, 0, true);         // method: STORE
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0x5421, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      new Uint8Array(ch, 46).set(nameBytes);

      centralParts.push(new Uint8Array(ch));
      offset += 30 + nameBytes.length + size;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new ArrayBuffer(22);
    const ev = new DataView(eocd);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  // ===================== XML HELPERS =====================
  function xmlEsc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')
      // Strip illegal XML 1.0 control chars
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '');
  }

  function runXml(text, opts = {}) {
    const size = (opts.sizePt || 10.5) * 2; // half-points
    const color = opts.color || '1E2A28';
    const bold = opts.bold ? '<w:b/><w:bCs/>' : '';
    const italic = opts.italic ? '<w:i/><w:iCs/>' : '';
    const lines = String(text || '').split(/\r?\n/);
    const inner = lines.map((line, idx) =>
      `${idx > 0 ? '<w:br/>' : ''}<w:t xml:space="preserve">${xmlEsc(line)}</w:t>`
    ).join('');
    return `<w:r><w:rPr><w:rFonts w:ascii="Microsoft JhengHei" w:hAnsi="Microsoft JhengHei" w:eastAsia="Microsoft JhengHei" w:cs="Microsoft JhengHei"/>${bold}${italic}<w:color w:val="${color}"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr>${inner}</w:r>`;
  }

  function paraXml(runs, opts = {}) {
    const before = opts.before !== undefined ? opts.before : 60;
    const after = opts.after !== undefined ? opts.after : 100;
    const line = opts.line || 320;
    const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : '';
    const shd = opts.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${opts.fill}"/>` : '';
    const border = opts.bottomBorder
      ? `<w:pBdr><w:bottom w:val="single" w:sz="${opts.borderSz || 12}" w:space="4" w:color="${opts.bottomBorder}"/></w:pBdr>`
      : '';
    const keepNext = opts.keepNext ? '<w:keepNext/>' : '';
    return `<w:p><w:pPr>${keepNext}${border}${shd}<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>${align}</w:pPr>${runs}</w:p>`;
  }

  function drawingParaXml(rId, docPrId, widthEmu, heightEmu, name) {
    return `<w:p><w:pPr><w:spacing w:before="100" w:after="60"/><w:jc w:val="center"/></w:pPr><w:r><w:drawing>` +
      `<wp:inline distT="0" distB="0" distL="0" distR="0" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">` +
      `<wp:extent cx="${widthEmu}" cy="${heightEmu}"/>` +
      `<wp:effectExtent l="0" t="0" r="0" b="0"/>` +
      `<wp:docPr id="${docPrId}" name="${xmlEsc(name)}"/>` +
      `<wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr>` +
      `<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">` +
      `<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
      `<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
      `<pic:nvPicPr><pic:cNvPr id="${docPrId}" name="${xmlEsc(name)}"/><pic:cNvPicPr/></pic:nvPicPr>` +
      `<pic:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>` +
      `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${widthEmu}" cy="${heightEmu}"/></a:xfrm>` +
      `<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>` +
      `</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
  }

  // ===================== IMAGE TO JPEG BYTES =====================
  function dataUrlToBytes(dataUrl) {
    const parts = dataUrl.split(',');
    const bin = atob(parts[1]);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  async function resolveImageAsJpeg(src) {
    return new Promise((resolve) => {
      if (!src) { resolve(null); return; }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const maxW = 960;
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
          const jpegUrl = cv.toDataURL('image/jpeg', 0.85);
          resolve({ bytes: dataUrlToBytes(jpegUrl), width: w, height: h });
        } catch {
          // Fallback if dataUrl was already valid JPEG/PNG
          if (src.startsWith('data:image/jpeg;base64,')) {
            resolve({ bytes: dataUrlToBytes(src), width: img.naturalWidth || 800, height: img.naturalHeight || 450 });
          } else {
            resolve(null);
          }
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  // ===================== PUBLIC DOCX GENERATOR =====================
  window.GDDDocxExporter = {
    async buildDocxBlob(draft, chapters, checklist) {
      const title = (draft.gameTitle || '').trim() || '未命名數位遊戲企劃書';
      const team = (draft.team || '').trim() || '未填寫';
      const dateStr = new Date().toLocaleDateString('zh-TW');
      const checkedSet = new Set(draft.checked || []);

      const bodyParts = [];
      const mediaEntries = [];
      const relEntries = [
        { id: 'rId1', type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles', target: 'styles.xml' }
      ];
      let nextRid = 10;
      let nextDocPr = 1;

      // Cover Title & Metadata
      bodyParts.push(paraXml(
        runXml(`${title} — 遊戲企劃書（GDD）`, { sizePt: 20, bold: true, color: '233C39' }),
        { before: 0, after: 140, bottomBorder: '233C39', borderSz: 18 }
      ));
      bodyParts.push(paraXml(
        runXml(`組員：${team}　｜　匯出日期：${dateStr}　｜　自我檢核進度：${checkedSet.size} / ${checklist.length} 項`, { sizePt: 10, color: '53655C' }),
        { before: 40, after: 220, fill: 'F5F1D9' }
      ));

      // All 9 Chapters
      for (const ch of chapters) {
        bodyParts.push(paraXml(
          runXml(`${ch.num}｜${ch.title}`, { sizePt: 14, bold: true, color: '25708A' }),
          { before: 240, after: 110, fill: 'F5F1D9', bottomBorder: '25708A', borderSz: 10, keepNext: true }
        ));

        for (const f of ch.fields) {
          bodyParts.push(paraXml(
            runXml(`■ ${f.label}`, { sizePt: 11, bold: true, color: '172A28' }),
            { before: 120, after: 40, keepNext: true }
          ));
          const val = (draft.fields && draft.fields[f.key] || '').trim() || '（尚未填寫）';
          bodyParts.push(paraXml(
            runXml(val, { sizePt: 10.5, color: '233C39' }),
            { before: 20, after: 110, line: 340 }
          ));
        }

        // Chapter Images
        const imgs = (draft.images && draft.images[ch.id]) || [];
        for (let idx = 0; idx < imgs.length; idx++) {
          const im = imgs[idx];
          const resolved = await resolveImageAsJpeg(im.dataUrl);
          if (resolved && resolved.bytes.length > 0) {
            const rId = `rId${nextRid++}`;
            const imgFile = `media/image${nextDocPr}.jpg`;
            mediaEntries.push({ name: `word/${imgFile}`, data: resolved.bytes });
            relEntries.push({
              id: rId,
              type: 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/image',
              target: imgFile
            });
            // Fit within 5.6 inches width (5120640 EMU), max 3.6 inches height
            const maxW = 5120640;
            const maxH = 3291840;
            const ratio = resolved.width / Math.max(1, resolved.height);
            let wEmu = maxW;
            let hEmu = Math.round(wEmu / ratio);
            if (hEmu > maxH) {
              hEmu = maxH;
              wEmu = Math.round(hEmu * ratio);
            }
            bodyParts.push(drawingParaXml(rId, nextDocPr++, wEmu, hEmu, im.name || `image_${idx + 1}.jpg`));
            bodyParts.push(paraXml(
              runXml(`圖 ${ch.num}-${idx + 1}：${im.caption || im.name || '設計參考圖'}`, { sizePt: 9.5, italic: true, color: '53655C' }),
              { before: 20, after: 120, align: 'center' }
            ));
          }
        }
      }

      // Shared References
      bodyParts.push(paraXml(
        runXml('參考來源與待確認事項', { sizePt: 13.5, bold: true, color: '25708A' }),
        { before: 260, after: 100, fill: 'F5F1D9', bottomBorder: '25708A', borderSz: 10, keepNext: true }
      ));
      bodyParts.push(paraXml(
        runXml((draft.references || '').trim() || '（無）', { sizePt: 10.5, color: '233C39' }),
        { before: 40, after: 180, line: 340 }
      ));

      // 10-Item Self-Check Table
      bodyParts.push(paraXml(
        runXml('交稿前 10 項自我檢核表', { sizePt: 13.5, bold: true, color: '25708A' }),
        { before: 220, after: 100, fill: 'F5F1D9', bottomBorder: '25708A', borderSz: 10, keepNext: true }
      ));

      const tblRows = checklist.map(item => {
        const done = checkedSet.has(item.id);
        return `<w:tr>` +
          `<w:tc><w:tcPr><w:tcW w:w="900" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="${done ? 'D8E5D5' : 'FFFDF3'}"/></w:tcPr>` +
          paraXml(runXml(done ? '☑ 已過關' : '☐ 待確認', { sizePt: 9.5, bold: true, color: done ? '25644A' : '9C3828' }), { before: 40, after: 40, align: 'center' }) +
          `</w:tc>` +
          `<w:tc><w:tcPr><w:tcW w:w="8126" w:type="dxa"/></w:tcPr>` +
          paraXml(runXml(item.title, { sizePt: 10, bold: true, color: '172A28' }) + runXml(` — ${item.desc}`, { sizePt: 9.5, color: '53655C' }), { before: 40, after: 40, line: 280 }) +
          `</w:tc></w:tr>`;
      }).join('');

      bodyParts.push(
        `<w:tbl><w:tblPr><w:tblW w:w="9026" w:type="dxa"/><w:tblBorders>` +
        `<w:top w:val="single" w:sz="6" w:space="0" w:color="233C39"/>` +
        `<w:left w:val="single" w:sz="6" w:space="0" w:color="233C39"/>` +
        `<w:bottom w:val="single" w:sz="6" w:space="0" w:color="233C39"/>` +
        `<w:right w:val="single" w:sz="6" w:space="0" w:color="233C39"/>` +
        `<w:insideH w:val="single" w:sz="4" w:space="0" w:color="C9CBB6"/>` +
        `<w:insideV w:val="single" w:sz="4" w:space="0" w:color="C9CBB6"/>` +
        `</w:tblBorders></w:tblPr>${tblRows}</w:tbl>`
      );

      // Build OOXML files
      const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

      const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

      const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${relEntries.map(r => `  <Relationship Id="${r.id}" Type="${r.type}" Target="${r.target}"/>`).join('\n')}
</Relationships>`;

      const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault><w:rPr>
      <w:rFonts w:ascii="Microsoft JhengHei" w:hAnsi="Microsoft JhengHei" w:eastAsia="Microsoft JhengHei" w:cs="Microsoft JhengHei"/>
      <w:sz w:val="21"/><w:szCs w:val="21"/>
    </w:rPr></w:rPrDefault>
  </w:docDefaults>
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
  </w:style>
</w:styles>`;

      const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${bodyParts.join('\n    ')}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

      const zipEntries = [
        { name: '[Content_Types].xml', data: utf8Bytes(contentTypesXml) },
        { name: '_rels/.rels', data: utf8Bytes(rootRelsXml) },
        { name: 'word/_rels/document.xml.rels', data: utf8Bytes(docRelsXml) },
        { name: 'word/styles.xml', data: utf8Bytes(stylesXml) },
        { name: 'word/document.xml', data: utf8Bytes(documentXml) },
        ...mediaEntries
      ];

      return buildZipBlob(zipEntries);
    }
  };
})();
