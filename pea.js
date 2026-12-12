/* pea.js · แบบรับรองตนเองการติดตั้ง กฟภ. (ต่ำกว่า 200 kW แรงดันต่ำ 220/380 V)
   - Word: แก้ XML ของไฟล์ต้นฉบับ forms/pea-selfcert-lv.docx ตรง ๆ (แบบ kpi.js) · แทรกรูปใต้ "หัวข้อที่ N" ของเอกสารแนบ 1–8
   - PDF: หน้าต้นฉบับที่แปลงเป็นรูป (forms/pea/p-02..p-10.jpg) + รูปงาน วางตำแหน่งเดียวกัน
   - หน้าแรกเว้นว่างให้กรอกมือ · ไม่มีเอกสารแนบ 9 · ไม่ใส่ชื่อ/ลายเซ็นวิศวกร (ผู้ใช้ 12 ธ.ค. 69)
   ใช้ได้ทั้งในเบราว์เซอร์ (window.CLPea) และ node (ทดสอบ) */
(function (root) {
  'use strict';
  var SLOTS = [
    { t: 'สถานที่ติดตั้งระบบผลิตไฟฟ้า', n: 'สถานที่ติดตั้ง', h: 'หน้าบ้าน + มุมสูงเห็นแผง' },
    { t: 'แผงโฟโตโวลเตอิค (PV)', n: 'แผง PV', h: 'ภาพรวมแผงบนหลังคา + ฉลากรุ่นแผง' },
    { t: 'อินเวอร์เตอร์ (Inverter)', n: 'อินเวอร์เตอร์', h: 'ตัวเครื่อง + ฉลากรุ่น + สติกเกอร์ S/N' },
    { t: 'การตั้งค่าอินเวอร์เตอร์ (Inverter Setting)', n: 'ตั้งค่าอินเวอร์เตอร์', h: 'หน้า Grid code = TAI-PEA ทุกเครื่อง' },
    { t: 'อุปกรณ์ป้องกัน (RCBO / RCD / ELCB)', n: 'กันไฟรั่ว RCBO', h: 'ตู้ AC + ภาพใกล้ตัวกันไฟรั่ว' },
    { t: 'AC Surge Protection Device (AC SPD)', n: 'AC SPD', h: 'ตู้ AC + ภาพใกล้ SPD' },
    { t: 'Export Limiting Device', n: 'กันไหลย้อน', h: 'มิเตอร์กันย้อน + CT ที่ตู้เมน' },
    { t: 'จุดเชื่อมต่อใต้เบรกเกอร์ประธาน', n: 'จุดเชื่อมต่อ', h: 'ตู้เมน (ปิด/เปิดฝา) + ภาพใกล้เบรกเกอร์' }
  ];
  var PAGE_W = 595.28, PAGE_H = 841.89;
  var AREA = { x: 85, y: 118, w: 454, h: 560 }, GAP = 10;   // พื้นที่รูปบนหน้าแนบ (pt) · Word ใช้ขนาดเดียวกัน

  // กล่องรูปตามสัดส่วนรูป (กว้าง/สูง) · 1–2 รูป = แถวละรูป · 3 รูปขึ้นไป = แถวละ 2 · จัดกลางทั้งแนวตั้งและแนวนอน
  function layout(ratios) {
    var n = ratios.length; if (!n) return [];
    var cols = n <= 2 ? 1 : 2, rows = Math.ceil(n / cols);
    var cw = (AREA.w - GAP * (cols - 1)) / cols, ch = (AREA.h - GAP * (rows - 1)) / rows;
    var fit = ratios.map(function (r) { r = r > 0 ? r : 4 / 3; return r > cw / ch ? { w: cw, h: cw / r } : { w: ch * r, h: ch }; });
    var rh = [], tot = 0;
    for (var i = 0; i < rows; i++) { var m = 0; for (var c = 0; c < cols; c++) { var f = fit[i * cols + c]; if (f && f.h > m) m = f.h; } rh.push(m); tot += m; }
    tot += GAP * (rows - 1);
    var y = AREA.y + Math.max(0, (AREA.h - tot) / 2), out = [];
    for (var r2 = 0; r2 < rows; r2++) {
      var row = fit.slice(r2 * cols, r2 * cols + cols), rw = row.reduce(function (s, f) { return s + f.w; }, 0) + GAP * (row.length - 1);
      var x = AREA.x + (AREA.w - rw) / 2;
      row.forEach(function (f) { out.push({ x: x, y: y + (rh[r2] - f.h) / 2, w: f.w, h: f.h }); x += f.w + GAP; });
      y += rh[r2] + GAP;
    }
    return out;
  }

  // ย่อรูป (เบราว์เซอร์) → JPEG ด้านยาวไม่เกิน max · หมุนตาม EXIF
  function prepImage(src, max) {
    max = max || 1600;
    var blobP = typeof src === 'string' ? fetch(src).then(function (r) { return r.blob(); }) : Promise.resolve(src);
    return blobP.then(function (b) {
      var bmp = typeof createImageBitmap === 'function'
        ? createImageBitmap(b, { imageOrientation: 'from-image' }).catch(function () { return loadImg(b); })
        : loadImg(b);
      return bmp;
    }).then(function (im) {
      var w = im.width, h = im.height, s = Math.min(1, max / Math.max(w, h));
      var c = document.createElement('canvas'); c.width = Math.round(w * s); c.height = Math.round(h * s);
      var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
      if (im.close) try { im.close(); } catch (e) {}
      return new Promise(function (ok, no) { c.toBlob(function (bl) { bl ? ok(bl) : no(new Error('ย่อรูปไม่สำเร็จ')); }, 'image/jpeg', 0.82); })
        .then(function (bl) { return bl.arrayBuffer(); })
        .then(function (ab) { return { bytes: new Uint8Array(ab), w: c.width, h: c.height }; });
    });
  }
  function loadImg(b) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(b), im = new Image();
      im.onload = function () { URL.revokeObjectURL(u); ok(im); };
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error('เปิดรูปนี้ไม่ได้ (รองรับ JPG / PNG)')); };
      im.src = u;
    });
  }

  /* ---------- Word ---------- */
  var EMU = 12700;   // 1 pt
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function ptext(p) { var t = '', re = /<w:t(?:\s[^>]*)?>([^<]*)<\/w:t>/g, m; while ((m = re.exec(p))) t += m[1]; return t; }
  // ย่อหน้าระดับบนสุดของ body (ย่อหน้าในกล่องข้อความซ้อนอยู่ข้างในได้ จึงนับชั้นเอง ไม่ใช้ regex ตรง ๆ)
  // ของที่อยู่ระหว่างย่อหน้า (ตาราง ฯลฯ) ติดไปกับย่อหน้าถัดไป · คืน {pre, P[], tail}
  function topParas(body) {
    var re = /<w:p(?=[\s>\/])[^>]*?(\/?)>|<\/w:p>/g, m, depth = 0, start = -1, P = [], gaps = [], cut = 0;
    while ((m = re.exec(body))) {
      if (m[0] === '</w:p>') { depth--; if (!depth) { P.push(body.slice(start, re.lastIndex)); cut = re.lastIndex; } continue; }
      if (m[1] === '/') { if (!depth) { gaps.push(body.slice(cut, m.index)); P.push(m[0]); cut = re.lastIndex; } continue; }
      if (!depth) { gaps.push(body.slice(cut, m.index)); start = m.index; }
      depth++;
    }
    var pre = gaps[0] || '';
    for (var i = 1; i < P.length; i++) if (gaps[i]) P[i] = gaps[i] + P[i];   // เก็บของระหว่างย่อหน้าไว้หน้าย่อหน้าถัดไป
    return { pre: pre, P: P, tail: body.slice(cut) };
  }
  function drawing(rid, id, w, h) {
    var cx = Math.round(w * EMU), cy = Math.round(h * EMU);
    return '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="' + cx + '" cy="' + cy + '"/>' +
      '<wp:docPr id="' + id + '" name="รูป ' + id + '"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr>' +
      '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
      '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="' + id + '" name="pea' + id + '.jpeg"/><pic:cNvPicPr/></pic:nvPicPr>' +
      '<pic:blipFill><a:blip r:embed="' + rid + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>' +
      '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic>' +
      '</a:graphicData></a:graphic></wp:inline></w:drawing></w:r>';
  }
  var GAP_RUN = '<w:r><w:rPr><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">   </w:t></w:r>';
  function rowPara(runs, first) {
    return '<w:p><w:pPr><w:spacing w:before="' + (first ? 120 : 160) + '" w:after="0" w:line="240" w:lineRule="auto"/><w:jc w:val="center"/></w:pPr>' + runs.join(GAP_RUN) + '</w:p>';
  }

  // tpl: ArrayBuffer/Uint8Array ของ .docx · pages[0..7] = รูปของเอกสารแนบ 1–8 [{bytes,w,h}] · ll = พิกัด (ไม่บังคับ)
  function buildDocx(tpl, pages, ll) {
    var JSZip = root.JSZip || (typeof require === 'function' ? require('jszip') : null);
    return JSZip.loadAsync(tpl).then(function (z) {
      return Promise.all([z.file('word/document.xml').async('string'), z.file('word/_rels/document.xml.rels').async('string')]).then(function (a) {
        var doc = a[0], rels = a[1];
        var bs = doc.indexOf('<w:body>') + 8, be = doc.lastIndexOf('<w:sectPr');
        var sp = topParas(doc.slice(bs, be)), P = sp.P, pre = sp.pre, tail = sp.tail;
        var att = {};   // ย่อหน้า "เอกสารแนบ N"
        P.forEach(function (p, i) { var mm = ptext(p).replace(/\s+/g, ' ').trim().match(/^เอกสารแนบ (\d)$/); if (mm) att[+mm[1]] = i; });
        for (var n = 1; n <= 8; n++) if (att[n] == null) throw new Error('ไฟล์ต้นฉบับไม่มี "เอกสารแนบ ' + n + '"');
        var rid = 900, did = 1000, files = [], relAdd = '', out = P.slice(), drop = {}, ins = {};
        for (var k = 1; k <= 8; k++) {
          // ขึ้นหน้าใหม่ที่ "เอกสารแนบ N" เสมอ (ต้นฉบับใช้บรรทัดว่างดันหน้า)
          out[att[k]] = out[att[k]].replace('<w:pPr>', '<w:pPr><w:pageBreakBefore/>');
          var start = att[k] + 2, end = k < 8 ? att[k + 1] : P.length;
          if (k === 1 && /Longitude/.test(ptext(P[start]))) {
            if (ll) out[start] = out[start].replace(/(<w:u w:val="dotted"\/><\/w:rPr><w:t xml:space="preserve">)( +)(<\/w:t>)/, function (s0, x, sp, y) { return x + ' ' + esc(ll) + ' ' + sp.slice(Math.min(sp.length - 6, Math.round(String(ll).length * 1.7) + 2)) + y; });
            start++;
          }
          for (var i = start; i < end; i++) if (!ptext(P[i]).trim() && !/<w:drawing|<w:pict|<w:sectPr/.test(P[i])) drop[i] = 1;
          var imgs = pages[k - 1] || [];
          if (imgs.length) {
            var L = layout(imgs.map(function (x) { return x.w / x.h; })), cols = imgs.length <= 2 ? 1 : 2, paras = [];
            for (var r = 0; r < imgs.length; r += cols) {
              var runs = [];
              for (var c = r; c < Math.min(imgs.length, r + cols); c++) {
                var id = 'rIdPea' + (++rid), fn = 'pea' + rid + '.jpeg';
                files.push({ fn: fn, bytes: imgs[c].bytes });
                relAdd += '<Relationship Id="' + id + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/' + fn + '"/>';
                runs.push(drawing(id, ++did, L[c].w, L[c].h));
              }
              paras.push(rowPara(runs, r === 0));
            }
            ins[start] = paras.join('');
          }
        }
        var nb = pre;
        out.forEach(function (p, i) { if (ins[i] != null) nb += ins[i]; if (!drop[i]) nb += p; });
        Object.keys(ins).forEach(function (i) { if (+i >= out.length) nb += ins[i]; });
        doc = doc.slice(0, bs) + nb + tail + doc.slice(be);
        rels = rels.replace('</Relationships>', relAdd + '</Relationships>');
        z.file('word/document.xml', doc); z.file('word/_rels/document.xml.rels', rels);
        files.forEach(function (f) { z.file('word/media/' + f.fn, f.bytes); });
        return z.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
      });
    });
  }

  /* ---------- PDF ---------- */
  // bgs[0..8] = หน้าแรก + แนบ 1–8 (JPEG ของหน้าต้นฉบับ) · pages[0..7] เหมือน buildDocx
  function buildPdf(bgs, pages, ll) {
    var J = (root.jspdf || (typeof require === 'function' ? require('jspdf') : {})).jsPDF;
    var d = new J({ unit: 'pt', format: 'a4', compress: true });
    for (var i = 0; i < 9; i++) {
      if (i) d.addPage('a4');
      d.addImage(bgs[i], 'JPEG', 0, 0, PAGE_W, PAGE_H, 'bg' + i, 'FAST');
      if (!i) continue;
      if (i === 1 && ll) { d.setFont('helvetica', 'normal'); d.setFontSize(12); d.text(String(ll), 222, 100.5); }
      var imgs = pages[i - 1] || [], L = layout(imgs.map(function (x) { return x.w / x.h; }));
      imgs.forEach(function (im, j) { d.addImage(im.bytes, 'JPEG', L[j].x, L[j].y, L[j].w, L[j].h, 'p' + i + '_' + j, 'FAST'); });
    }
    return new Uint8Array(d.output('arraybuffer'));
  }

  function fileName(j, ext) {
    var t = String((j && (j.title || j.jobNo)) || 'งาน').replace(/[\/\\:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim().slice(0, 80);
    return 'แบบรับรองตนเอง กฟภ - ' + t + '.' + ext;
  }

  var API = { SLOTS: SLOTS, layout: layout, prepImage: prepImage, buildDocx: buildDocx, buildPdf: buildPdf, fileName: fileName, AREA: AREA };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.CLPea = API;
})(typeof window !== 'undefined' ? window : globalThis);
