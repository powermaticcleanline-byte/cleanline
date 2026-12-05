---
name: CLEANLINE Console
description: ห้องควบคุมของเจ้าของระบบ · ธีมพิกเซลน่ารักสดใส เบาเครื่อง (ไฟล์นี้ครอบคลุม console.html เท่านั้น)
colors:
  pixel-ink: "#2b2540"
  paper-cream: "#fffaf0"
  butter-cream: "#fff3c9"
  sky-top: "#7cc6ff"
  sky-mid: "#a8dcff"
  sky-low: "#d7f0ff"
  bubblegum: "#ff8fb8"
  bubblegum-soft: "#ffd6e6"
  lemon: "#ffd447"
  lemon-soft: "#fff1b8"
  mint: "#5fd39b"
  mint-soft: "#c9f5de"
  pool-blue: "#5fb8ff"
  tangerine: "#ff9a52"
  muted-ink: "#4a4360"
  quiet-ink: "#5b5470"
  ok-text: "#16794a"
  warn-text: "#9a5a00"
  bad-text: "#c2391b"
  link-blue: "#1f6fd1"
  bar-track: "#f1ecdf"
typography:
  wordmark:
    fontFamily: "Press Start 2P, monospace"
    fontSize: "15px"
    letterSpacing: "1px"
  numeral:
    fontFamily: "Jersey 10, Mitr, sans-serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1.05
  headline:
    fontFamily: "Mitr, Noto Sans Thai, sans-serif"
    fontSize: "36px"
    fontWeight: 500
    lineHeight: 1.2
  title:
    fontFamily: "Mitr, Noto Sans Thai, sans-serif"
    fontSize: "18px"
    fontWeight: 500
  body:
    fontFamily: "Mitr, Noto Sans Thai, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Mitr, Noto Sans Thai, sans-serif"
    fontSize: "14px"
    fontWeight: 500
rounded:
  none: "0px"
spacing:
  card-pad: "20px 22px"
  gap: "16px"
components:
  button-default:
    backgroundColor: "#fff"
    textColor: "{colors.pixel-ink}"
    rounded: "{rounded.none}"
  button-default-hover:
    backgroundColor: "{colors.lemon-soft}"
  button-primary:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.pixel-ink}"
    rounded: "{rounded.none}"
  button-danger:
    backgroundColor: "{colors.tangerine}"
    textColor: "{colors.pixel-ink}"
  card:
    backgroundColor: "{colors.paper-cream}"
    textColor: "{colors.pixel-ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.card-pad}"
  card-inner:
    backgroundColor: "#fff"
    rounded: "{rounded.none}"
  nav-item-active:
    backgroundColor: "{colors.bubblegum}"
    textColor: "{colors.pixel-ink}"
  pill:
    backgroundColor: "{colors.mint-soft}"
    textColor: "{colors.pixel-ink}"
    rounded: "{rounded.none}"
  input:
    backgroundColor: "#fff"
    textColor: "{colors.pixel-ink}"
    rounded: "{rounded.none}"
---

# Design System: CLEANLINE Console

ขอบเขต: `console.html` (และหน้าเข้าระบบ Console ที่วาดใน `gdb.js` กิ่ง `st.page==='console'`) เท่านั้น · Management (`index.html` `mg.css`) และ Man (`engineer.html`) ใช้ภาษาภาพอีกชุด ยังไม่ได้บันทึกในไฟล์นี้

## Overview

**Creative North Star: "ห้องควบคุมเกม 8-bit ยามเช้า"**

Console มีผู้ใช้คนเดียวคือเจ้าของระบบ เปิดดูภาพรวมงานโซลาร์ทั้งบริษัทบนโน้ตบุ๊กและมือถือ ผู้ใช้ขอ "Pixel น่ารักสดใส" เพราะธีมเทคเดิม (กระจกเบลอ HUD แสงตามเมาส์) ทำให้เครื่องกระตุก ธีมนี้จึงต้องสดใสและเบาเครื่องไปพร้อมกัน: ฟ้าใสมีเมฆพิกเซล การ์ดครีมขอบหมึกหนา เงาแข็งไม่เบลอ ไม่มีแอนิเมชันวน

**Key Characteristics:**
- พื้นฟ้าไล่สามขั้น + เมฆพิกเซล SVG ภาพเดียวปูซ้ำ (`body:after`)
- ทุกแผงเป็นกระดาษครีม ขอบหมึก 3px เงาแข็ง 4px มุมเหลี่ยม
- สีสดใช้เป็นพื้น (ชมพู เหลือง มิ้นต์) ตัวหนังสือเป็นหมึกเสมอ
- ตัวเลขใหญ่เป็นพิกเซล ตัวหนังสือเนื้อหาเป็น Mitr อ่านไทยสบาย

## Colors

โทเคนอยู่ใน `:root` ตัวแรกของ console.html ที่เดียว · ชื่อเก่า (`--t --m --m2 --g --b --line --acc --accS --leaf --sun --warnc --cy`) ชี้มาที่ค่าพิกเซลแล้ว ใช้ต่อได้

### Primary
- **Pixel Ink** (#2b2540, `--ink`): ตัวหนังสือหลัก ขอบทุกแผง เงาแข็ง
- **Bubblegum** (#ff8fb8, `--pk`): เมนูที่เลือก กรอบโฟกัส เส้นชีพจร LIVE · ตัว I ในโลโก้

### Secondary
- **Lemon** (#ffd447, `--yl`) / **Lemon Soft** (#fff1b8, `--ylS`): hover · ป้ายเตือน · กล่องหมายเหตุ
- **Mint** (#5fd39b, `--mn`) / **Mint Soft** (#c9f5de, `--mnS`): ปุ่มหลัก · ป้ายปกติ · แถวที่ยังไม่บันทึก

### Tertiary
- **Tangerine** (#ff9a52, `--or`): ตัวนับแจ้งเตือนในเมนู · ปุ่มอันตราย
- **Pool Blue** (#5fb8ff, `--sk`): สถานะ "เสร็จแล้ว" ในกราฟ

### Neutral
- **Paper Cream** (#fffaf0, `--paper`): พื้นการ์ด แผ่นข้าง กล่องยืนยัน แจ้งเตือนสด
- **Butter Cream** (#fff3c9, `--cream`): เมนูข้าง
- **Sky** (#7cc6ff → #a8dcff → #d7f0ff): พื้นหลังทั้งแอปและหน้าเข้าระบบ
- **Muted Ink** (#4a4360, `--m`) / **Quiet Ink** (#5b5470, `--m2`): ข้อความรอง (≥4.5:1 บนครีมและฟ้า)
- **Bar Track** (#f1ecdf): รางของแถบ/มิเตอร์

### Status text (สำหรับตัวหนังสือเท่านั้น)
- **ok** #16794a (`--ok-t`) · **warn** #9a5a00 (`--warn-t`) · **bad** #c2391b (`--bad-t`) · **link** #1f6fd1 (`--link`)

**The Ink-On-Color Rule.** สีสด (ชมพู เหลือง มิ้นต์ ส้ม) เป็นพื้นเท่านั้น ตัวหนังสือบนพื้นสีใช้หมึก · ตัวหนังสือสถานะบนครีม/ขาวใช้ชุด `-t` ที่ผ่าน 4.5:1 ห้ามใช้ `--leaf` `--sun` `--warnc` เป็นสีตัวหนังสือ (เป็นสีจุด/แท่งกราฟ)

## Typography

**Wordmark:** Press Start 2P · **Numerals:** Jersey 10 · **Text:** Mitr (ไทย+ละติน) · โหลดจาก Google Fonts สามตระกูลเท่านั้น

### Hierarchy
- **Wordmark** (Press Start 2P 15px, tracking 1px): "CLEANLINE" ในเมนูข้างและหน้าเข้าระบบเท่านั้น
- **Numeral** (Jersey 10 400, 36px, lh 1.05): ตัวเลขในการ์ดสรุป (`.stat>b` `.kp b`) · นาฬิกาวงโค้ง 58px · นาฬิกาหน้าเข้าระบบ 84px
- **Headline** (Mitr 500, 36px): h1 หัวหน้า
- **Title** (Mitr 500, 18px): h2 หัวการ์ด
- **Body** (Mitr 400, 15px, lh 1.6): เนื้อหา ตาราง
- **Label** (Mitr 500, 14px): ป้าย ปุ่ม หัวตาราง · ขั้นต่ำ 14px (13px เฉพาะบรรทัดย่อยใต้ช่องบทบาท)

**The Pixel-For-Numbers Rule.** ฟอนต์พิกเซลใช้กับโลโก้และตัวเลขใหญ่เท่านั้น ห้ามใช้กับข้อความไทยหรือข้อความยาว (Pixelify Sans ลองแล้ว เลข 2/5 อ่านผิด)

## Layout

- จอคอม: grid 260px เมนูข้าง + เนื้อหา `main` สูงสุด 1520px · การ์ดเรียงตาราง 12 คอลัมน์ (`.c8 .c7 …`) ระยะห่าง 16px
- เมนูข้าง sticky เต็มความสูง · จอเตี้ย ≤920px ซ่อนบล็อกผู้ใช้ และย่อแถวเมนูเป็น 34px ให้ 11 เมนูไม่ต้องเลื่อน (ตรวจที่ 1440×900 · 1280×800 · 1366×768)
- มือถือ <900px: เมนูข้างเป็นแถบบน + ชิปเมนูเลื่อนข้าง · การ์ดซ้อนแนวตั้ง · ตารางกว้างเลื่อนข้างใน `.tw` (โฟกัสได้)

## Elevation & Depth

แบน 2 ระดับ ไม่มีเบลอ ไม่มีเงานุ่ม

### Shadow Vocabulary
- **Panel** (`box-shadow: 4px 4px 0 #2b2540`, `--sh`): การ์ด เมนูข้าง แผ่นข้าง กล่องยืนยัน แจ้งเตือนสด
- **Inner / Button** (`box-shadow: 2px 2px 0` / `3px 3px 0 #2b2540`, `--sh-sm`): กล่องย่อยในการ์ด ปุ่ม ป้ายเมนูที่เลือก
- **Pressed** (`transform: translate(3px,3px); box-shadow: none`): ปุ่มตอนกด

**The No-Blur Rule.** ห้าม `backdrop-filter` `filter: blur` และเงานุ่มทุกชนิด (เป็นต้นเหตุกระตุกเดิม)

## Shapes

มุมเหลี่ยมทั้งหมด (`border-radius: 0` ทุกอย่างใน main/aside/sheet/modal/pal) · ขอบหมึก 3px ที่แผง 2px ที่ของข้างใน · จุดสถานะเป็นสี่เหลี่ยม · เส้นคั่นแถวตารางเป็นเส้นประ 2px

## Components

### Buttons
- **Shape:** เหลี่ยม ขอบหมึก 3px เงา 3px
- **Default:** พื้นขาว · hover เหลืองอ่อน · active ยุบลง 3px
- **Primary (`.btn.g`):** มิ้นต์ · **Danger:** ส้ม · disabled จาง 50% ไม่มีเงา

### Cards / Containers
- **Background:** ครีม · เมนูข้าง = butter cream
- **Border/Shadow:** หมึก 3px + Panel shadow
- **Inner boxes** (`.stat .st .tm .att .fw-it .fw-d .km-c .kp>div`): ขาว ขอบ 2px เงา 2px · hover เหลืองอ่อน · ที่เลือก ชมพูอ่อน
- **Internal Padding:** 20px 22px

### Inputs
- ขาว ขอบหมึก 2px เงาด้านในจาง · โฟกัส = กรอบชมพู 3px · placeholder #9a93ad · caret หมึก · checkbox สีมิ้นต์ (`accent-color`)

### Navigation
- ปุ่มเมนูขอบโปร่ง 2px · hover เหลืองอ่อน+ขอบหมึก · ที่เลือก ชมพู ขอบหมึก เงา 3px · ตัวนับ = ส้มขอบหมึก

### Pills
- เหลี่ยม ขอบ 2px · ปกติมิ้นต์อ่อน · bad แดงอ่อน · warn เหลืองอ่อน · gray ขาว

### Motion (signature: 8-bit steps)
- **ภาษาการเคลื่อนไหว:** ขยับเป็นจังหวะ `steps()` เหมือนสไปรต์เกม ใช้ transform/opacity เท่านั้น ไม่มี bounce ไม่มี blur
- **เปลี่ยนแท็บ (`.fx` ครั้งเดียว):** การ์ดลอยขึ้น 8px `steps(4)` 240ms หน่วงไล่กันสูงสุด 120ms · แถบ/แท่งกราฟเติมแบบหลอดเลือดเกม `steps(8)` 400ms
- **แจ้งเตือนสด:** เลื่อนเข้าจากขวา 24px `steps(4)` 240ms · ออก `steps(3)` 180ms (ออกเร็วกว่าเข้า)
- **แผ่นข้าง:** เลื่อนเข้า `steps(5)` 250ms · แถวในแผ่น `steps(3)` 180ms · จุดใหม่ในวงโค้ง `steps(3)` 300ms
- **ปุ่ม:** กดยุบ 3px 60ms · สวิตช์ปิดปรับปรุง ปุ่มเลื่อน `steps(2)` 120ms
- **ลดการเคลื่อนไหว:** ไม่มีการเคลื่อนที่ทั้งหมด เหลือแจ้งเตือนสดจางเข้า/ออก 120ms และการเปลี่ยนสีสถานะ · ไฟ LIVE ไม่กระพริบ · ECG และเล่นวันนี้ซ้ำหยุด

### LIVE strip (signature)
- เส้นชีพจร canvas ชมพู→หมึก 3px · วาด 10 ครั้ง/วิ ด้วย setTimeout · หยุดเมื่อแท็บซ่อน/ลดการเคลื่อนไหว · ไฟ LIVE กระพริบ `steps(1)` เฉพาะเมื่อไม่ได้ตั้งลดการเคลื่อนไหว

## Do's and Don'ts

### Do:
- **Do** ใช้ตัวแปรใน `:root` ตัวแรกเท่านั้น (`--ink --paper --pk --yl --mn --ok-t …`) ถ้าต้องสีใหม่ให้เพิ่มเป็นโทเคนก่อน
- **Do** วางแผงใหม่ด้วยพื้นครีม ขอบหมึก 3px เงา `--sh` มุม 0
- **Do** สีที่วาดใน SVG/canvas จาก JS ใช้ค่าพาเลตนี้ (หมึก #2b2540 · ข้อความรอง #4a4360/#5b5470 · เส้นจาง rgba(43,37,64,.12–.22))
- **Do** ตรวจ axe 0 violations และเมนูพอดีจอ 800px หลังแก้หน้าใดๆ

### Don't:
- **Don't** ใช้ backdrop-filter, blur, แสงเรือง (text-shadow/drop-shadow), แอนิเมชันวนไม่รู้จบ, เอฟเฟกต์ตามเมาส์, View Transition
- **Don't** ใช้ฟอนต์พิกเซลกับข้อความไทย
- **Don't** ใช้สีสดเป็นสีตัวหนังสือบนพื้นอ่อน
- **Don't** เพิ่ม `!important` ใหม่ (เหลือ 90 ตัวที่ต้องชนะกฎโครงเดิม · ลดต่อได้เมื่อรื้อกฎโครงเก่า)
- **Don't** ใช้ easing โค้งเด้ง (cubic-bezier overshoot) หรือแอนิเมชันที่ยาวเกิน 400ms นอกจาก "เล่นวันนี้ซ้ำ"
