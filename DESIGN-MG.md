---
name: CLEANLINE Management + Man
description: ระบบงานโซลาร์ของทีม CLEANLINE · Management (ออฟฟิศ) และ Man (ช่างหน้างาน) ใช้ชุดสีเดียวกัน (Console ใช้ DESIGN.md แยก)
colors:
  green-950: "#24520a"
  green-900: "#2f6b0a"
  green-700: "#3d7c0e"
  green-600: "#458c10"
  lime-500: "#8dc63f"
  lime-brand: "#92d400"
  green-200: "#c5e09c"
  green-150: "#d2e8b4"
  green-100: "#e7f3d6"
  green-50: "#eef7e2"
  ok: "#16a34a"
  ok-text: "#166534"
  ok-bg: "#dcfce7"
  ink: "#16171d"
  black: "#111214"
  ink-2: "#292b3a"
  text-2: "#525c6e"
  text-3: "#606f85"
  muted: "#6a6e78"
  bad: "#b42318"
  bad-500: "#dc2626"
  bad-bg: "#fdecec"
  warn: "#b54708"
  warn-500: "#f59e0b"
  surface: "#ffffff"
typography:
  desktop:
    fontFamily: "Noto Sans Thai Looped, Noto Sans Thai, system-ui, sans-serif"
    fontSize: "15px"
  man-mobile:
    fontFamily: "Prompt, Sarabun, Noto Sans Thai, system-ui, sans-serif"
    fontSize: "15px"
  page-title:
    fontFamily: "Noto Sans Thai Looped, sans-serif"
    fontSize: "32px"
    fontWeight: 600
  label:
    fontFamily: "Noto Sans Thai Looped, sans-serif"
    fontSize: "14px"
rounded:
  pill: "999px"
  control: "12px"
  card: "24px"
  panel-desk: "32px"
spacing:
  gap: "16px"
  card-pad: "20px 24px"
components:
  button-primary:
    backgroundColor: "{colors.black}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: "44px"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
  pill-ok:
    backgroundColor: "{colors.ok-bg}"
    textColor: "{colors.ok-text}"
    rounded: "{rounded.pill}"
  nav-active:
    backgroundColor: "{colors.green-50}"
    textColor: "{colors.green-900}"
    rounded: "{rounded.control}"
---

# CLEANLINE Management + Man

## Overview
งานจริงของทีมติดตั้งโซลาร์: ออฟฟิศจองคิว/มอบงานใน Management บนคอม ช่างเปิด Man บนมือถือที่หน้างาน (กลางแดด สัญญาณไม่ดี มือไม่ว่าง) โหมด Operate ทั้งคู่: อ่านเร็ว กดถูก รูปแบบเหมือนแอป Google ที่คนคุ้น (Gmail/Drive/ปฏิทิน) แบรนด์อยู่ที่สีเขียวกับรายละเอียด ไม่ใช่ลูกเล่น

Man จอคอมต้องใช้โครงและ logic ของ Management จริง (ตาราง ตัวกรอง แถบขั้นงาน การ์ด) ส่วน Man มือถือคงหน้าตาเดิมที่ทีมชอบ (หัวเขียว แถบเมนูล่าง)

## Colors
**ที่อยู่ของค่า:** บล็อก `:root{--cl-…}` ท้ายคอมเมนต์บนสุดของ `mg.css` และใน `<style>` แรกของ `engineer.html` **ต้องเหมือนกันทั้ง 2 ที่** (แก้ค่าไหนให้แก้ทั้งสองไฟล์) · ใน CSS ใช้ `var(--cl-…)` · ใน JS (สร้าง HTML/SVG/canvas) ใช้ค่า hex ตัวเดียวกับตาราง เพราะ var() ใช้ในแอตทริบิวต์ SVG และ canvas ไม่ได้

- **เขียวแบรนด์** `green-700` = สีหลัก (ลิงก์ ปุ่มเลือกอยู่ ตัวหนังสือเน้น) · `green-900` = เขียวเข้ม (หัวเขียว Man ต้นทาง ตัวหนังสือบนพื้นเขียวอ่อน) · `green-600` = พื้นเขียวที่มีตัวขาวทับ · `lime-500`/`lime-brand` = เส้น/จุด/กราฟเท่านั้น **ห้ามใช้เป็นสีตัวหนังสือ**
- **พื้นเขียวอ่อน** `green-50` (เมนูที่เลือก แถบแนะนำ) → `green-100` → `green-150` → `green-200` (เส้นขอบ)
- **สถานะ** ตัวหนังสือใช้ `ok-text` / `bad` / `warn` (ผ่าน 4.5:1 บนพื้นอ่อน) · ตัว `ok` `bad-500` `warn-500` ใช้เป็นจุด ไอคอน แถบ ไม่ใช่ตัวหนังสือ
- **ตัวหนังสือ** `ink` (หลัก) · `text-2` (รอง) · `text-3`/`muted` (ป้าย คำอธิบาย) · `black` = ปุ่มหลักสีดำ
- เทากับพื้นผิว/เส้นขอบอ่อน (#eef0f3 #f3f4f6 ฯลฯ) ยังเป็น hex ตรง ๆ หลายค่า: รวมรอบหน้า

## Typography
ขั้นต่ำ **14px** ทุกตัวหนังสือบนจอคอมทั้ง 2 แอป (Man มือถือยังมี 12px ในป้ายเล็ก ตามกติกาห้ามรื้อหน้าตามือถือ) · จอคอม Noto Sans Thai Looped · Man มือถือ Prompt (ฝังในไฟล์) · ชื่อเครื่องมือบนมือถือใช้ชื่อสั้นคำเดียว (ปฏิทิน จำลอง เข็มทิศ เส้นทาง สินค้า โหลดไฟ) ห้ามตัดคำไทยกลางคำ

## Layout
Management/Man จอคอม: เมนูซ้ายติดจอ + ค้นหากลางบน + หัวข้อหน้า 32px บนพื้น + การ์ดขาว · Man จอคอมทุกกฎขึ้นต้น `html.desk` และอยู่ท้าย `<style>` · ≤1100px เมนูย่อเหลือไอคอน (ข้อความยังอยู่สำหรับโปรแกรมอ่านจอ) · Man มือถือ: หัวเขียว + การ์ดลอย + แถบเมนูล่าง กว้างสูงสุด 480px

## Elevation & Depth
การ์ด = พื้นทึบ + เส้นขอบ 1px + เงานุ่มด้านล่าง · **ไม่ใช้ backdrop-filter/เบลอ** (ทำเครื่องเก่าหน่วง เอาออกหมด 10 ธ.ค. 69) · แถบบน/เมนูล่างที่ลอยใช้พื้นทึบ ≥97%

## Shapes
ปุ่มและป้าย = pill 999px · ช่องกรอก/ปุ่มเมนู 12px · การ์ด 20–24px · แผงใหญ่จอคอม 32–38px

## Components
- ปุ่มหลัก ดำ pill สูง 44px · ปุ่มรอง ขาวขอบเทา · ปุ่มที่มีไอคอนอย่างเดียวต้องมี `aria-label`
- ปุ่มที่มีข้อความอยู่แล้ว **ห้ามใส่ aria-label ทับ** ถ้าต้องอธิบายเพิ่มใช้ span ซ่อน `.vh` (มีทั้ง 2 แอป) ต่อท้ายข้อความที่เห็น
- ป้ายสถานะ (`.pill`) พื้นอ่อน + ตัวหนังสือสีสถานะเข้ม
- ตารางเลื่อนข้างต้องมี `tabindex="0"` + `role="region"` + `aria-label`

## Do's and Don'ts
- Do ใช้ `var(--cl-…)` ทุกครั้งที่เพิ่มสีใน CSS · Do ตรวจ 4.5:1 ทุกตัวหนังสือบนพื้นเขียว/พื้นสี
- Don't เพิ่มเขียวค่าใหม่ใกล้ ๆ ของเดิม · Don't ใช้ lime เป็นตัวหนังสือ · Don't ใช้เบลอหลังกระจก · Don't แก้ Man มือถือโดยไม่เทียบภาพ 390px ก่อน/หลัง
