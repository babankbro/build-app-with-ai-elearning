## ข้อมูลทั่วไปของใบงาน

| รายการ | รายละเอียด |
|---|---|
| เวลา | 20 นาที |
| สิ่งที่ต้องมี | เว็บจากโจทย์ใดโจทย์หนึ่ง บัญชี GitHub และ Vercel |
| ผลงาน | ลิงก์ `vercel.app` ส่งในกลุ่ม LINE |

## ขั้นที่ 1 · ตรวจข้อมูลก่อนส่ง

- [ ] ไม่มีชื่อบุคคล เลขประจำตัว เบอร์โทรส่วนตัว ในไฟล์ใดของโฟลเดอร์
- [ ] โฟลเดอร์ `raw` (โจทย์ 3) เป็นข้อมูลจำลองหรือลบตัวตนแล้ว

## ขั้นที่ 2 · สร้าง repo และ push

1. ที่ `github.com` กด New repository ตั้งชื่อ เลือก Public **ไม่ติ๊ก** Add a README
2. รันในโฟลเดอร์ของเว็บ

```powershell
git init -b main
git add .
git commit -m "เว็บรุ่นแรก"
git remote add origin (วาง URL ของ repo ใหม่)
git push -u origin main
```

สำหรับโจทย์ 1 ใช้ 2 บรรทัดนี้แทน

```powershell
git remote set-url origin (วาง URL ของ repo ใหม่)
git push -u origin main
```

- [ ] เปิด repo บน GitHub แล้วเห็นไฟล์ของเว็บ

## ขั้นที่ 3 · Deploy ที่ Vercel

1. `vercel.com` → Create New → Project → Import ที่ repo
2. โจทย์ 3 ตั้ง Root Directory เป็น `web`
3. กด Deploy

- [ ] ลิงก์ `vercel.app` เปิดจากโทรศัพท์ได้
- [ ] ตัวเลขตรวจบนเว็บออนไลน์ตรงกับในเครื่อง

## ขั้นที่ 4 · แก้แล้ว push ซ้ำ

แก้หัวข้อของเว็บ 1 จุด แล้ว

```powershell
git add .
git commit -m "แก้หัวข้อ"
git push
```

- [ ] โหลดลิงก์เดิมใหม่ภายใน 1 นาที เว็บเปลี่ยนเอง

## ขั้นที่ 5 · (ถ้ามี Docker) รันใน container

```prompt
สร้าง Dockerfile สำหรับเว็บนี้ ใช้ nginx:alpine เสิร์ฟไฟล์ของเว็บ ถ้าเว็บต้อง build ให้ build ใน Dockerfile แล้วเสิร์ฟไฟล์ผลลัพธ์ และสร้าง .dockerignore บอกคำสั่ง build และ run ที่ใช้เปิดที่พอร์ต 8080
```

```powershell
docker build -t my-web .
docker run -d -p 8080:80 --name my-web my-web
```

- [ ] `http://localhost:8080` แสดงเว็บเดียวกับบน Vercel

## จุดตรวจรวม

- [ ] ส่งลิงก์ `vercel.app` ในกลุ่ม LINE
- [ ] ผ่านรายการตรวจก่อนส่งงานใน[บทเรียน](/module/07)
