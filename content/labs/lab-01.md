## ข้อมูลทั่วไปของใบงาน

| รายการ | รายละเอียด |
|---|---|
| เวลา | 20 นาที (ทำก่อนวันอบรม) |
| ผลงาน | ภาพหน้าจอผลคำสั่งตรวจเครื่อง และไฟล์ `hello.txt` |

## ขั้นที่ 1 · ตรวจเครื่อง

เปิด PowerShell แล้วพิมพ์ทีละบรรทัด

```powershell
node -v
git --version
npm.cmd -v
```

- [ ] `node -v` ได้ v22.13 ขึ้นไป
- [ ] `git --version` ได้เลขรุ่น

## ขั้นที่ 2 · ตั้งค่า Git

```powershell
git config --global user.name "ชื่อผู้ใช้ GitHub"
git config --global user.email "อีเมลที่ใช้สมัคร GitHub"
```

## ขั้นที่ 3 · ทดสอบ Antigravity

1. สร้างโฟลเดอร์ `Documents\agy-test`
2. เปิด Antigravity กดชื่อโปรเจกต์ใต้ช่องพิมพ์ › **New Project** แล้วเลือกโฟลเดอร์นี้
3. พิมพ์คำสั่ง

```prompt
สร้างไฟล์ hello.txt มีข้อความ ok หนึ่งบรรทัด แล้วตอบสั้น ๆ ว่าทำอะไรไป
```

- [ ] มีไฟล์ `hello.txt` ในโฟลเดอร์
- [ ] เปิดไฟล์แล้วเห็นคำว่า `ok`

## ขั้นที่ 4 · เตรียมโฟลเดอร์ 3 โจทย์

1. สร้าง `Documents\workshop` (ว่าง · ถ้า Documents อยู่ใน OneDrive ใช้ `C:\workshop` แทน)
2. สร้าง `Documents\room-schedule` แล้วดาวน์โหลด [room-bookings.csv](/api/content/downloads/room-bookings.csv) ลงโฟลเดอร์นี้
3. สร้าง `Documents\my-web-vault\raw` แล้วดาวน์โหลด [grants-raw.txt](/api/content/downloads/grants-raw.txt) ลงโฟลเดอร์ `raw`

## จุดตรวจ

- [ ] ผ่านคำสั่งตรวจเครื่อง
- [ ] Antigravity สร้างไฟล์ได้
- [ ] มีโฟลเดอร์ครบ 3 โฟลเดอร์ ชื่อภาษาอังกฤษ
- [ ] เข้าสู่ระบบ GitHub และ Vercel ได้
