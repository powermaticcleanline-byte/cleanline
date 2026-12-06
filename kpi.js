/* kpi.js · สร้างไฟล์ FM-EN-028-A (Check List Survey Solar Cell) จากข้อมูลใบสำรวจ
   - ใช้ฟอร์มจริงของบริษัท forms/FM-EN-028-A.xlsx เป็นแม่แบบ (ฟอร์มเปล่า ไม่มีข้อมูลลูกค้า)
   - แก้ XML ในไฟล์ตรง ๆ เพื่อให้ช่องติ๊กแบบใหม่ของ Excel โลโก้ และขอบตารางอยู่ครบ
   - ใช้ได้ทั้งในเบราว์เซอร์ (window.JSZip) และ node (require('jszip')) */
(function (root) {
  'use strict';
  var TPL = 'forms/FM-EN-028-A.xlsx?v=1';
  var SHEET = 'xl/worksheets/sheet1.xml', SST = 'xl/sharedStrings.xml', DRAW = 'xl/drawings/drawing1.xml', DREL = 'xl/drawings/_rels/drawing1.xml.rels';

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cellRe(ref) { return new RegExp('<c r="' + ref + '"([^>]*?)(?:/>|>([\\s\\S]*?)</c>)'); }
  function styleOf(attrs) { var m = /\ss="(\d+)"/.exec(attrs || ''); return m ? ' s="' + m[1] + '"' : ''; }
  function put(xml, ref, kind, val) {
    var re = cellRe(ref), m = re.exec(xml);
    if (!m) throw new Error('ไม่พบช่อง ' + ref + ' ในฟอร์ม');
    var s = styleOf(m[1]), c;
    if (kind === 'b') c = '<c r="' + ref + '"' + s + ' t="b"><v>' + (val ? 1 : 0) + '</v></c>';
    else if (kind === 'n') c = '<c r="' + ref + '"' + s + '><v>' + val + '</v></c>';
    else c = val === '' || val == null ? '<c r="' + ref + '"' + s + '/>' :
      '<c r="' + ref + '"' + s + ' t="inlineStr"><is><t xml:space="preserve">' + esc(val) + '</t></is></c>';
    return xml.replace(re, c);
  }
  function sstText(sstXml, ref, sheetXml) {
    var m = cellRe(ref).exec(sheetXml); if (!m || !/t="s"/.test(m[1])) return '';
    var i = +(/<v>(\d+)<\/v>/.exec(m[2]) || [])[1], items = sstXml.match(/<si>[\s\S]*?<\/si>/g) || [];
    return (items[i] || '').replace(/<rPh[\s\S]*?<\/rPh>/g, '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  }
  function serial(d) {   // วันที่แบบ Excel (เวลาท้องถิ่น)
    var x = d instanceof Date ? d : new Date(String(d).length <= 10 ? d + 'T00:00:00' : d);
    if (isNaN(x)) return null;
    return Math.round((Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) - Date.UTC(1899, 11, 30)) / 864e5);
  }
  function near(v, opts) { v = +v; if (!(v > 0)) return -1; var b = 0; opts.forEach(function (o, i) { if (Math.abs(o - v) < Math.abs(opts[b] - v)) b = i; }); return b; }
  function num(v) { return (+v).toLocaleString('en-US', { maximumFractionDigits: 2 }); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function thTime(ms) { var d = new Date(ms); return isNaN(d) ? '' : two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + (d.getFullYear() + 543) + ' ' + two(d.getHours()) + '.' + two(d.getMinutes()) + ' น.'; }
  function b64ToU8(b64) {
    b64 = String(b64).replace(/^data:[^,]*,/, '');
    if (typeof atob === 'function') { var s = atob(b64), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
    return Uint8Array.from(Buffer.from(b64, 'base64'));
  }
  function pngSize(u8) {   // อ่านขนาดจากหัว PNG
    if (u8[0] !== 0x89 || u8[1] !== 0x50) return null;
    var v = function (o) { return ((u8[o] << 24) | (u8[o + 1] << 16) | (u8[o + 2] << 8) | u8[o + 3]) >>> 0; };
    return { w: v(16), h: v(20) };
  }

  /* D = { jobNo, date, time, workers, name, phone, address, email, lat, lng,
           site:{phase,utility,meterSize,houseType,roofStructure,roofType},
           req:{wantKwp,avgBill,systemType,govSubsidy,taxDeduction,note},
           prop:{systemType,batteryKwh,optBirdNet}, note, sign:{img,at} } */
  function fill(sheet, sst, D) {
    var x = sheet, s = D.site || {}, r = D.req || {}, p = D.prop || {};
    var T = function (ref, v) { x = put(x, ref, 's', v); }, B = function (ref, v) { x = put(x, ref, 'b', !!v); };
    T('A4', 'No.' + (D.jobNo || ''));
    var sd = serial(D.date); x = sd ? put(x, 'G4', 'n', sd) : put(x, 'G4', 's', '');
    T('F6', D.time ? String(D.time).replace(':', '.') + ' น.' : '');
    T('B8', D.workers || '');
    T('B10', D.name || ''); T('F10', D.phone || ''); T('B11', D.address || ''); T('B12', D.email || '');
    T('F12', D.lat != null && D.lng != null && D.lat !== '' ? (+D.lat).toFixed(6) + ', ' + (+D.lng).toFixed(6) : '');
    B('B14', r.taxDeduction === true); B('F14', r.govSubsidy === true);
    B('B15', s.phase === '1'); B('B16', s.phase === '3');
    B('F15', s.utility === 'MEA'); B('F16', s.utility === 'PEA');
    B('B17', s.meterSize === '15(45)'); B('B18', s.meterSize === '30(100)'); B('B19', s.meterSize === 'อื่นๆ');
    B('F17', s.roofStructure === 'เหล็ก'); B('F18', s.roofStructure === 'ไม้'); B('F19', s.roofStructure === 'อื่นๆ');
    var ht = { 'บ้านเดี่ยว': 'B20', 'ทาวน์โฮม': 'B21', 'ทาวน์เฮาส์': 'B22', 'สำนักงาน': 'B23', 'อื่นๆ': 'B24' };
    ['B20', 'B21', 'B22', 'B23', 'B24'].forEach(function (c) { B(c, ht[s.houseType] === c); });
    var rt = { 'กระเบื้องซีแพคโมเนีย': 'F20', 'กระเบื้องลอนคู่': 'F21', 'เมทัลชีท': 'F22', 'อื่นๆ': 'F23' };
    ['F20', 'F21', 'F22', 'F23'].forEach(function (c) { B(c, rt[s.roofType] === c); });
    T('F24', +r.avgBill > 0 ? 'ประมาณ ' + num(r.avgBill) + ' บาท' : sstText(sst, 'F24', sheet));
    // ขนาดระบบที่ต้องการ: ตรงก็ติ๊ก · ไม่ตรงติ๊กช่องใกล้สุด แล้วเขียนตัวเลขจริงต่อท้าย
    var KW = [5, 10, 30], kc = ['C25', 'C26', 'C27'], ki = near(r.wantKwp, KW);
    ['B25', 'B26', 'B27'].forEach(function (c, i) { B(c, i === ki); });
    if (ki >= 0 && +r.wantKwp !== KW[ki]) T(kc[ki], KW[ki] + ' kWp   ต้องการ ' + num(r.wantKwp) + ' kWp');
    // แบต: ใช้แบตในแบบที่เสนอแบบที่ 1
    var BK = [5, 10, 16], bc = ['C28', 'C29', 'C30'], bi = near(p.batteryKwh, BK);
    ['B28', 'B29', 'B30'].forEach(function (c, i) { B(c, i === bi); });
    if (bi >= 0 && +p.batteryKwh !== BK[bi]) T(bc[bi], BK[bi] + ' kWh   ใช้ ' + num(p.batteryKwh) + ' kWh');
    var sys = r.systemType || p.systemType || '';
    B('F25', sys === 'On Grid'); B('F26', sys === 'Hybrid');
    var known = !!sys || +p.batteryKwh > 0, bk = sys === 'Hybrid' || +p.batteryKwh > 0;
    B('F27', known && bk); B('F28', known && !bk);
    var hasP = p.optBirdNet != null; B('F29', hasP && !!p.optBirdNet); B('F30', hasP && !p.optBirdNet);
    var tail = sstText(sst, 'B32', sheet), nt = [r.note, D.note].filter(function (v) { return v && String(v).trim(); }).join('\n');
    T('B32', nt ? nt + '\n' + tail : tail);
    // ผู้แจ้งงาน ผู้รับแจ้งงาน ผู้อนุมัติ ลายเซ็นผู้ให้บริการ = เว้นไว้ (ผู้ใช้สั่ง 6 ธ.ค.)
    T('F36', D.sign && D.sign.at ? thTime(D.sign.at) : '');
    return x;
  }
  /* ช่องหมายเหตุในฟอร์มไม่ตัดบรรทัด → ทำสไตล์ใหม่ที่ตัดบรรทัด (คัดลอกจากสไตล์เดิมของช่อง) */
  function wrapStyle(styles, sheet, ref) {
    var m = cellRe(ref).exec(sheet), si = m && /\ss="(\d+)"/.exec(m[1]);
    var cx = /<cellXfs count="(\d+)">([\s\S]*?)<\/cellXfs>/.exec(styles);
    if (!si || !cx) return { styles: styles, sheet: sheet };
    var xfs = cx[2].match(/<xf\b[^>]*?(?:\/>|>[\s\S]*?<\/xf>)/g) || [], src = xfs[+si[1]];
    if (!src) return { styles: styles, sheet: sheet };
    var al = '<alignment horizontal="center" vertical="center" wrapText="1"/>', nx;
    if (/<alignment\b[^>]*\/>/.test(src)) nx = src.replace(/<alignment\b[^>]*\/>/, al);
    else if (/\/>$/.test(src)) nx = src.replace(/\/>$/, ' applyAlignment="1">' + al + '</xf>');
    else nx = src.replace(/>/, '>' + al);
    nx = nx.replace(/applyAlignment="0"/, 'applyAlignment="1"');
    var n = +cx[1];
    styles = styles.replace(cx[0], '<cellXfs count="' + (n + 1) + '">' + cx[2] + nx + '</cellXfs>');
    sheet = sheet.replace(cellRe(ref), function (all, attrs, inner) { return all.replace(/\ss="\d+"/, ' s="' + n + '"'); });
    return { styles: styles, sheet: sheet };
  }
  function addSign(zip, sheet, img) {
    var u8 = b64ToU8(img), sz = pngSize(u8) || { w: 3, h: 1 };
    zip.file('xl/media/image_sign.png', u8);
    sheet = sheet.replace(/<row r="35"([^>]*?)ht="[^"]*"/, '<row r="35"$1ht="48"');
    var E = 9525, boxW = 180 * E, boxH = 60 * E, k = Math.min(boxW / sz.w, boxH / sz.h), w = Math.round(sz.w * k), h = Math.round(sz.h * k);
    var anchor = '<xdr:oneCellAnchor><xdr:from><xdr:col>5</xdr:col><xdr:colOff>' + Math.round((boxW - w) / 2 + 2 * E) + '</xdr:colOff><xdr:row>34</xdr:row><xdr:rowOff>' + Math.round((boxH - h) / 2) + '</xdr:rowOff></xdr:from>' +
      '<xdr:ext cx="' + w + '" cy="' + h + '"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id="90" name="ลายเซ็นลูกค้า"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr>' +
      '<xdr:blipFill><a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="rIdSign"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill>' +
      '<xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + w + '" cy="' + h + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor>';
    return Promise.all([zip.file(DRAW).async('string'), zip.file(DREL).async('string')]).then(function (a) {
      zip.file(DRAW, a[0].replace('</xdr:wsDr>', anchor + '</xdr:wsDr>'));
      zip.file(DREL, a[1].replace('</Relationships>', '<Relationship Id="rIdSign" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/image_sign.png"/></Relationships>'));
      return sheet;
    });
  }
  /* สร้างไฟล์: tpl = ArrayBuffer/Uint8Array ของแม่แบบ (ไม่ใส่ = ดึงจาก TPL) → Promise<Uint8Array> */
  function fm028(D, tpl) {
    var JSZip = root.JSZip || (typeof require === 'function' ? require('jszip') : null);
    if (!JSZip) return Promise.reject(new Error('ยังโหลดตัวสร้างไฟล์ไม่เสร็จ'));
    var get = tpl ? Promise.resolve(tpl) : fetch(TPL).then(function (r) { if (!r.ok) throw new Error('โหลดฟอร์มไม่สำเร็จ'); return r.arrayBuffer(); });
    return get.then(function (buf) { return JSZip.loadAsync(buf); }).then(function (zip) {
      return Promise.all([zip.file(SHEET).async('string'), zip.file(SST).async('string'), zip.file('xl/styles.xml').async('string')]).then(function (a) {
        var sheet = fill(a[0], a[1], D), w = wrapStyle(a[2], sheet, 'B32');
        sheet = w.sheet; zip.file('xl/styles.xml', w.styles);
        return (D.sign && D.sign.img ? addSign(zip, sheet, D.sign.img) : Promise.resolve(sheet)).then(function (sh) {
          zip.file(SHEET, sh);
          return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });
        });
      });
    });
  }
  function fileName(D) {
    var d = String(D.date || '').slice(0, 10);
    return ('FM-EN-028-A ' + (D.jobNo || '') + ' ' + (D.site_label || D.name || '') + ' ' + d).replace(/[\\/:*?"<>|#&']/g, ' ').replace(/\s+/g, ' ').trim() + '.xlsx';
  }
  /* แปลงงานในระบบ → ข้อมูลฟอร์ม · C = {customers, sites, products, members} */
  function fromJob(j, C) {
    C = C || {};
    var c = (C.customers || {})[j.customerId] || {}, s = (C.sites || {})[j.siteId] || {}, v = j.sv || {};
    var P = Array.isArray(C.products) ? C.products : Object.keys(C.products || {}).map(function (k) { return C.products[k]; });
    var p0 = Array.isArray(j.proposals) && j.proposals.length ? j.proposals[0] : null;
    var bm = p0 ? p0.batteryModel : j.proposedBatteryModel, bq = +(p0 ? p0.batteryQty : j.proposedBatteryQty) || 1;
    var bat = bm ? P.filter(function (x) { return x && x.category === 'BATTERY' && x.model === bm; })[0] : null;
    var opt = p0 ? p0.options : j.proposedOptions;
    var ci = (j.checkins || []).filter(function (x) { return x && x.kind === 'onsite' && x.lat != null; }).pop();
    var lead = j.surveyor || ((C.members || {})[j.surveyorId] || {}).name || '';
    var helpers = String(j.surveyHelpers || '').split(/\s*[,+\/]\s*|\s+และ\s+/).map(function (x) { return x.trim(); }).filter(Boolean);
    var onsite = v.onsite ? new Date(v.onsite) : null;
    var day = onsite && !isNaN(onsite) ? onsite.getFullYear() + '-' + two(onsite.getMonth() + 1) + '-' + two(onsite.getDate()) : String(j.surveyDate || j.queueDate || '').slice(0, 10);
    return {
      jobNo: j.jobNo || '', date: day, time: j.queueTime || '', workers: [lead].concat(helpers.filter(function (h) { return h !== lead; })).filter(Boolean).join(', '),
      name: c.name || '', phone: c.phone || s.phone || '', email: c.email || '', site_label: s.label || j.title || '',
      address: [s.label || '', s.address || c.address || ''].filter(Boolean).join('\n'),
      lat: s.lat != null && s.lat !== '' ? s.lat : ci ? ci.lat : null, lng: s.lng != null && s.lng !== '' ? s.lng : ci ? ci.lng : null,
      site: s, req: j.request || {},
      prop: { systemType: (p0 && p0.systemType) || '', batteryKwh: bat && +bat.kwh ? Math.round(bat.kwh * bq * 10) / 10 : 0, optBirdNet: opt ? !!opt.birdNet : (p0 || j.proposedModel ? false : null) },
      note: j.proposedNote || '',
      sign: v.sign && /^data:image\/png/.test(v.sign.img || '') ? { img: v.sign.img, at: v.sign.at } : (v.sign ? { at: v.sign.at } : null)
    };
  }
  /* งานไหนควรมีใบสำรวจใน KPI: ลูกค้าเซ็นปิดงานสำรวจแล้ว */
  function surveyDone(j) { return !!(j && j.sv && j.sv.sign && j.status !== 'deleted'); }
  function yearOf(D) { var y = +String(D.date || '').slice(0, 4); return y ? y + 543 : new Date().getFullYear() + 543; }
  function prefix(D) { return 'FM-EN-028-A ' + (D.jobNo || '') + ' '; }
  function u8ToB64(u8) { if (typeof Buffer !== 'undefined' && typeof window === 'undefined') return Buffer.from(u8).toString('base64'); var s = '', n = 0x8000; for (var i = 0; i < u8.length; i += n) s += String.fromCharCode.apply(null, u8.subarray(i, i + n)); return btoa(s); }
  /* สร้าง + อัปโหลดลง KPI > Survey > ปี · db = CLGDB.db */
  function uploadSurvey(db, j, C) {
    var D = fromJob(j, C);
    return fm028(D).then(function (u8) {
      return db.call('kpiput', { jobId: j.id, kind: 'survey', year: yearOf(D), name: fileName(D), b64: u8ToB64(u8) });
    });
  }
  function download(D) {   // ดาวน์โหลดไฟล์ลงเครื่อง (ใช้ตอนตรวจ/พรีวิว)
    return fm028(D).then(function (u8) {
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([u8], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
      a.download = fileName(D); document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    });
  }
  var api = { uploadSurvey: uploadSurvey, download: download, fm028: fm028, fileName: fileName, fromJob: fromJob, surveyDone: surveyDone, yearOf: yearOf, prefix: prefix, _fill: fill };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.CLKPI = api;
})(typeof window !== 'undefined' ? window : globalThis);
