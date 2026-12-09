## วัตถุประสงค์การเรียนรู้

- ส่งโค้ดขึ้น GitHub และเผยแพร่ด้วย Vercel
- รันเว็บ static ใน Docker ด้วย nginx
- ใช้รายการตรวจก่อนส่งงานของทั้ง 3 โจทย์

> [!NOTE]
> ขั้นตอน GitHub และ Vercel ทดสอบจริงแล้วกับเว็บตารางห้องประชุมของโจทย์ 2 เมื่อ 9 ธ.ค. 2569 ลำดับการกดทีละขั้นพร้อมภาพหน้าจอ รวมถึงการ login gh และสร้าง token อยู่ใน[บทที่ 08](/module/08) ส่วนเว็บโจทย์ 1 และ 3 ยังไม่ได้ push จริง ถ้าหน้าจอต่างจากที่อธิบาย ให้ยึดหลักของแต่ละขั้น

## 1. จากเครื่องเราไปถึงลิงก์ออนไลน์

<div class="logo-strip"><span><img src="/images/logos/git.svg" alt="Git">Git</span><span><img src="/images/logos/github.svg" alt="GitHub">GitHub</span><span><img src="/images/logos/vercel.svg" alt="Vercel">Vercel</span><span><img src="/images/logos/docker.svg" alt="Docker">Docker</span></div>

```mermaid
flowchart LR
  A["โฟลเดอร์ในเครื่อง"] -- "git commit" --> B["ประวัติในเครื่อง"]
  B -- "git push" --> C["repo บน GitHub"]
  C -- "Vercel ดึงไป build" --> D["ลิงก์ vercel.app"]
```

- **commit** คือบันทึกชุดการแก้ไขพร้อมข้อความอธิบาย
- **push** คือส่ง commit ขึ้น GitHub
- **Vercel** ดึงโค้ดจาก GitHub ไปเผยแพร่ และทำซ้ำเองทุกครั้งที่ push

## 2. ![GitHub](/images/logos/github.svg)ส่งขึ้น GitHub

1. ที่ `github.com` กด **New repository** ตั้งชื่อ เลือก **Public** และ **ไม่ติ๊ก** Add a README
2. คัดลอกที่อยู่ repo ใหม่
3. รันคำสั่งในโฟลเดอร์ของเว็บ (เข้าสู่ระบบ GitHub ด้วยตนเองเมื่อถูกถาม)

โจทย์ 2 และ 3 (ยังไม่เคยเป็น repo)

```powershell
git init -b main
git add .
git commit -m "เว็บรุ่นแรก"
git remote add origin (วาง URL ของ repo ใหม่)
git push -u origin main
```

โจทย์ 1 (clone มาจาก template จึงมี remote เดิมอยู่แล้ว)

```powershell
git remote set-url origin (วาง URL ของ repo ใหม่)
git push -u origin main
```

> [!WARNING]
> repo แบบ Public ทุกคนเห็น ก่อน push ตรวจว่าไม่มีชื่อบุคคล เลขประจำตัว เบอร์โทรส่วนตัว รหัสผ่าน หรือไฟล์ในโฟลเดอร์ `raw` ที่ยังไม่ได้ลบข้อมูลส่วนบุคคล

## 3. ![Vercel](/images/logos/vercel.svg)เผยแพร่ด้วย Vercel

1. ที่ `vercel.com` กด **Create New → Project**
2. เลือก repo แล้วกด **Deploy**
3. เปิดลิงก์ `vercel.app` จากโทรศัพท์

| เว็บ | ตั้งค่าใน Vercel |
|---|---|
| โจทย์ 1 (Next.js) | ไม่ต้องตั้งค่า Vercel รู้จัก Next.js เอง |
| โจทย์ 2 (3 ไฟล์) | ไม่ต้องตั้งค่า `index.html` ต้องอยู่ชั้นบนสุดของ repo |
| โจทย์ 3 (เว็บอยู่ในโฟลเดอร์ `web`) | ตั้ง **Root Directory = web** |

## 4. ![Docker](/images/logos/docker.svg)รันใน Docker ด้วย nginx

เว็บทั้ง 3 โจทย์เป็นไฟล์ static จึงให้ AI สร้าง Dockerfile ได้ด้วยคำสั่งเดียว

```prompt
สร้าง Dockerfile สำหรับเว็บนี้ ใช้ nginx:alpine เสิร์ฟไฟล์ของเว็บ ถ้าเว็บต้อง build ให้ build ใน Dockerfile แล้วเสิร์ฟไฟล์ผลลัพธ์ และสร้าง .dockerignore บอกคำสั่ง build และ run ที่ใช้เปิดที่พอร์ต 8080
```

```powershell
docker build -t my-web .
docker run -d -p 8080:80 --name my-web my-web
```

แล้วเปิด `http://localhost:8080`

## 5. รายการตรวจก่อนส่งงาน

| โจทย์ | ตรวจอะไร | ต้องได้ |
|---|---|---|
| 1 | จำนวนบริการบนหน้าแรก · ค้นคำของบริการที่เพิ่ม | 5 บริการ · เจอหน้าบริการใหม่ |
| 1 | `npm run check` และ `npm run build` | พบปัญหา 0 จุด · build ผ่าน |
| 2 | การ์ดสรุป ขณะไม่กรอง | 40 รายการ · 5 คู่ · ห้องประชุม 1 · 63 ชั่วโมง |
| 2 | กรองห้องประชุม 2 · ป้ายเกินความจุ | 10 รายการ 2 คู่ · 3 รายการ |
| 2 | ย่อหน้าต่างให้แคบกว่า 720 พิกเซล | เป็นรายการรายวัน ไม่เลื่อนแนวนอน |
| 3 | โน้ตในโฟลเดอร์ `notes` · ตัวเลขบนเว็บเทียบกับโน้ต 03 | 6 ไฟล์ (00–05) · ตรงกันทุกตัว |
| ทุกโจทย์ | ข้อมูลส่วนบุคคลในไฟล์ที่จะ push | ไม่มี |

## 6. ปัญหาที่พบบ่อย

| อาการ | วิธีแก้ |
|---|---|
| Git ขึ้น Author identity unknown | ตั้ง `user.name` และ `user.email` ตาม[บทที่ 01](/module/01) แล้ว commit ใหม่ |
| push ถูกปฏิเสธ | repo ใหม่ต้องว่าง สร้างใหม่โดยไม่ติ๊ก README |
| Vercel ขึ้น 404 | `index.html` ต้องอยู่ชั้นบนสุด หรือตั้ง Root Directory ให้ถูก |
| Vercel build ไม่ผ่าน (โจทย์ 1) | รัน `npm run build` ในเครื่อง แล้วส่งข้อความ error ให้ AI แก้ |
| Docker ขึ้น port is already allocated | เปลี่ยนเป็น `-p 8081:80` แล้วเปิด `localhost:8081` |
| แก้แล้วหน้าเว็บไม่เปลี่ยน | กด Ctrl+F5 |

## สรุป

- commit → push → Vercel เผยแพร่เอง และอัปเดตเองทุกครั้งที่ push
- ตรวจข้อมูลส่วนบุคคลทุกครั้งก่อน push ขึ้น repo สาธารณะ
- เว็บ static รันได้ทั้งบน Vercel และใน Docker ด้วย nginx

## ต่อยอดวันที่ 2

เว็บวันนี้แสดงผลจากไฟล์อย่างเดียว วันที่ 2 จะเพิ่มแบบฟอร์มรับข้อมูล ฐานข้อมูล และนำขึ้นเซิร์ฟเวอร์ของมหาวิทยาลัยด้วย Docker Compose ให้นำแบบฟอร์มจริง 1 ใบ (ลบข้อมูลส่วนบุคคลแล้ว) มาด้วย
