## วัตถุประสงค์การเรียนรู้

- ติดตั้งเครื่องมือครบ และตรวจเครื่องด้วยคำสั่ง 3 บรรทัดได้
- เปิดโฟลเดอร์ทำงานใน Antigravity และทดสอบให้สร้างไฟล์ได้
- เตรียมโฟลเดอร์ของทั้ง 3 โจทย์

## 1. รายการเครื่องมือ

<div class="logo-strip"><span><img src="/images/logos/antigravity.svg" alt="Antigravity">Antigravity</span><span><img src="/images/logos/nodedotjs.svg" alt="Node.js">Node.js</span><span><img src="/images/logos/git.svg" alt="Git">Git</span><span><img src="/images/logos/obsidian.svg" alt="Obsidian">Obsidian</span><span><img src="/images/logos/googlechrome.svg" alt="Chrome">Chrome</span><span><img src="/images/logos/github.svg" alt="GitHub">GitHub</span><span><img src="/images/logos/vercel.svg" alt="Vercel">Vercel</span><span><img src="/images/logos/docker.svg" alt="Docker">Docker</span></div>

| เครื่องมือ | ใช้ทำอะไร | ใช้ในโจทย์ | ได้จาก | ตรวจว่าพร้อม |
|---|---|---|---|---|
| ![Antigravity](/images/logos/antigravity.svg)**Antigravity** | ผู้ช่วย AI ที่สร้างและแก้ไฟล์ในโฟลเดอร์ของเรา และรันคำสั่งให้ | 1 2 3 | `antigravity.google/download` | เข้าสู่ระบบด้วย Gmail ส่วนตัว เห็นช่องพิมพ์คำสั่ง |
| ![Node.js](/images/logos/nodedotjs.svg)**Node.js** รุ่น LTS | รันเว็บในเครื่อง และ build เว็บโจทย์ 1 | 1 2 3 | `nodejs.org` | `node -v` ได้ v22.13 ขึ้นไป |
| ![Git](/images/logos/git.svg)**Git** | clone โปรเจกต์ และส่งโค้ดขึ้น GitHub | 1 2 3 | `git-scm.com` | `git --version` ได้เลขรุ่น |
| ![Obsidian](/images/logos/obsidian.svg)**Obsidian** | เขียนและอ่านโน้ตความรู้ของงาน | 3 | `obsidian.md` | เปิดโฟลเดอร์เป็น vault ได้ |
| ![Chrome](/images/logos/googlechrome.svg)**Google Chrome** | เปิดเว็บ และดูขนาดมือถือด้วย F12 | 1 2 3 | `google.com/chrome` | เปิด `localhost:3000` ได้ |
| ![GitHub](/images/logos/github.svg)บัญชี **GitHub** | ที่เก็บโค้ดออนไลน์ | ส่งงาน | `github.com` | เข้าสู่ระบบได้ |
| ![Vercel](/images/logos/vercel.svg)บัญชี **Vercel** | เผยแพร่เว็บให้ได้ลิงก์ | ส่งงาน | `vercel.com` | เข้าด้วยบัญชี GitHub ได้ |
| ![Docker](/images/logos/docker.svg)**Docker Desktop** | รันเว็บใน container | ท้ายวัน | `docker.com` | `docker run hello-world` |

## 2. ดาวน์โหลดจากเว็บไซต์ทางการเท่านั้น

![nodejs.org/en/download เลือกรุ่นที่มีป้าย LTS แล้วกด Windows Installer (.msi)](/images/setup/06-node-download.jpg)

![git-scm.com/install/windows กด Click here to download](/images/setup/07-git-download.jpg)

![antigravity.google/download ส่วน Antigravity App กด Download for x64](/images/setup/08-agy-download.jpg)


ลำดับติดตั้งที่แนะนำ

1. **Chrome** และเข้าสู่ระบบ Gmail ส่วนตัว
2. **Node.js** กด Next ตามค่าเดิมทุกหน้า หน้า Tools for Native Modules ไม่ต้องติ๊ก
3. **Git** หน้า default editor เลือก Notepad และหน้า initial branch เลือก Override เป็น `main`
4. **Antigravity** เปิดแอป เข้าสู่ระบบ แล้วเลือกโฟลเดอร์ทำงาน
5. **Obsidian** เปิดแอป เลือก Open folder as vault
6. ปิดแล้วเปิด PowerShell ใหม่ แล้วตรวจเครื่อง

## 3. ตรวจเครื่อง

พิมพ์ใน PowerShell ทีละบรรทัด

```powershell
node -v
git --version
npm.cmd -v
```

ผลบนเครื่องที่ใช้ทำสื่อชุดนี้ (8 ธ.ค. 2569)

```output
v24.14.0
git version 2.42.0.windows.2
```

ตั้งชื่อและอีเมลให้ Git หนึ่งครั้ง (ใช้ของตนเอง)

```powershell
git config --global user.name "ชื่อผู้ใช้ GitHub"
git config --global user.email "อีเมลที่ใช้สมัคร GitHub"
```

## 4. ทดสอบ Antigravity

สร้างโฟลเดอร์ว่าง แล้วเปิดเป็นโฟลเดอร์ทำงานใน Antigravity: กดชื่อโปรเจกต์ใต้ช่องพิมพ์ › **New Project** เลือกโฟลเดอร์ แล้วกด **Select Folder** จากนั้นพิมพ์คำสั่งนี้

![กดชื่อโปรเจกต์ใต้ช่องพิมพ์ แล้วเลือก New Project (ภาพจากแอป Antigravity 8 ธ.ค. 2569)](/images/agy/new-project.png)


```prompt
สร้างไฟล์ hello.txt มีข้อความ ok หนึ่งบรรทัด แล้วตอบสั้น ๆ ว่าทำอะไรไป
```

```output
สร้างไฟล์ hello.txt พร้อมข้อความ ok หนึ่งบรรทัดเรียบร้อยแล้วครับ
```

![คำตอบจริงในแอป: สร้าง hello.txt แล้วขึ้นการ์ด 1 file changed](/images/agy/hello-reply.png)


เปิดโฟลเดอร์ใน File Explorer ต้องเห็นไฟล์ `hello.txt` ถ้าเห็น แปลว่า Antigravity สร้างไฟล์ในเครื่องได้

> [!TIP]
> Antigravity รันคำสั่งส่วนใหญ่ในกล่องทราย (sandbox) เองโดยไม่ถาม เช่น `npm install`, `npm run check` และคำสั่ง git ในเครื่อง กดลูกศรที่บรรทัด Ran … เพื่ออ่านคำสั่งได้ กล่องขออนุญาต **Allow …?** จะขึ้นเมื่อคำสั่งต้องออกอินเทอร์เน็ต เช่น `git clone` และ `npm run build` ของโจทย์ 1 ให้อ่านคำสั่งในกล่องก่อนกด **Yes, allow this time** ทุกครั้ง

![ปุ่มสิทธิ์ใต้ช่องพิมพ์ มี 4 ระดับ ใช้ Default ตลอดการอบรม](/images/agy/permission-mode.png)


## 5. เตรียมโฟลเดอร์ทำงาน

| โฟลเดอร์ (ใน Documents) | ใช้กับ | สิ่งที่ต้องมีก่อนเริ่ม |
|---|---|---|
| `workshop` | โจทย์ 1 | โฟลเดอร์ว่าง Antigravity จะ clone โปรเจกต์ลงโฟลเดอร์ย่อย `my-service-guide` |
| `room-schedule` | โจทย์ 2 | ไฟล์ [room-bookings.csv](/api/content/downloads/room-bookings.csv) หนึ่งไฟล์ |
| `my-web-vault` | โจทย์ 3 | โฟลเดอร์ย่อย `raw` ใส่ข้อความดิบของงาน ตัวอย่าง: [grants-raw.txt](/api/content/downloads/grants-raw.txt) |

> [!WARNING]
> ตั้งชื่อโฟลเดอร์และไฟล์เป็นภาษาอังกฤษ ไม่มีช่องว่าง เครื่องมือบางตัวทำงานผิดเมื่อเส้นทางมีภาษาไทย (เนื้อหาในไฟล์เป็นภาษาไทยได้ตามปกติ)

> [!WARNING]
> ถ้า Documents ของเครื่องซิงก์กับ OneDrive (ไฟล์มีไอคอนเมฆ) ให้สร้างโฟลเดอร์ `workshop` ไว้นอก OneDrive เช่น `C:\workshop` เพราะ `npm install` ของโจทย์ 1 สร้างไฟล์ราว 18,000 ไฟล์ (425 MB) ซึ่ง OneDrive จะอัปโหลดทั้งหมด

เปิดโฟลเดอร์ `my-web-vault` ใน Obsidian ด้วย **Open folder as vault** ปุ่ม Open แล้วกด Select Folder ถ้า Obsidian เปิด vault อื่นอยู่ ให้กดชื่อ vault มุมซ้ายล่าง › Manage vaults ก่อน

![หน้าจัดการ vault ของ Obsidian: Open folder as vault กดปุ่ม Open](/images/agy/obs-open-vault.png)


## 6. ปัญหาที่พบบ่อย

| อาการ | วิธีแก้ |
|---|---|
| พิมพ์ `node -v` แล้วไม่รู้จักคำสั่ง | ปิด PowerShell แล้วเปิดใหม่หลังติดตั้ง |
| ขึ้น running scripts is disabled | ใช้ `npm.cmd` และ `npx.cmd` แทน `npm` และ `npx` |
| Antigravity เข้าด้วยบัญชีมหาวิทยาลัยไม่ได้ | ใช้ Gmail ส่วนตัว |
| ไม่มีสิทธิ์ administrator | ใช้เครื่องสำรอง หรือจับคู่กับเพื่อน |
| ขึ้น Running หรือ Thinking นานเกิน 3 นาที | กดปุ่มหยุดสีแดง แล้วส่งคำสั่งเดิมในบทสนทนาใหม่ |
| โฟลเดอร์ `raw` ใน Obsidian ดูว่าง | Obsidian ไม่แสดงไฟล์ `.txt` และ `.csv` ไฟล์ยังอยู่ AI อ่านได้ตามปกติ |
| โควตา Antigravity แผนฟรีหมด | ดูโควตาที่เมนูโมเดล › View Usage · จับคู่กับเพื่อน หรือคัดลอกจากโฟลเดอร์เฉลย |

![เมนูโมเดล › View Usage แสดงโควตารายสัปดาห์และราย 5 ชั่วโมง (ในการรันจริง ทั้ง 3 โจทย์ใช้ราว 7% ของโควตารายสัปดาห์ของบัญชีที่ทดสอบ)](/images/agy/usage.png)


## สรุป

- เครื่องพร้อมเมื่อ `node -v` และ `git --version` ได้เลขรุ่น และ Antigravity สร้างไฟล์ได้
- Obsidian ไม่ต้องสมัครบัญชี โน้ตเป็นไฟล์ `.md` ธรรมดาในเครื่อง
- เตรียมโฟลเดอร์ 3 โฟลเดอร์ ชื่อภาษาอังกฤษ

## คำศัพท์สำคัญ

| ศัพท์ | ความหมาย |
|---|---|
| PowerShell | หน้าต่างพิมพ์คำสั่งของ Windows |
| LTS | รุ่นของ Node.js ที่ดูแลระยะยาว เหมาะกับการใช้งานทั่วไป |
| vault | โฟลเดอร์ที่ Obsidian เปิดเป็นคลังโน้ต |
| localhost | เว็บที่รันในเครื่องของเราเอง คนอื่นเปิดไม่ได้ |
