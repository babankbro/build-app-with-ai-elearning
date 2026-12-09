## วัตถุประสงค์การเรียนรู้

- สร้าง repo บน GitHub นำไฟล์เข้า และ clone ลงเครื่องได้ ทั้งสั่งผ่าน Antigravity และกดเองบนเว็บ
- รันเว็บในเครื่องด้วย `npx serve` และหยุดเว็บเมื่อใช้เสร็จ
- เชื่อม `gh` กับบัญชี GitHub ด้วยเบราว์เซอร์หรือ token อย่างปลอดภัย
- นำ repo ขึ้น Vercel แล้วแก้เว็บ push และเห็นเว็บจริงเปลี่ยนเอง

> [!NOTE]
> ทุกขั้นในบทนี้ทำจริงและถ่ายภาพเมื่อ 9 ธ.ค. 2569 กับ repo ตัวอย่าง `room-schedule-demo` (เว็บตารางห้องประชุมจากโจทย์ 2) ผลจริงอยู่ที่ https://github.com/babankbro/room-schedule-demo และ https://room-schedule-demo.vercel.app ผู้เรียนเปลี่ยนชื่อ repo และชื่อบัญชีเป็นของตนเอง เนื้อหาเดียวกันในรูปแบบพิมพ์ได้: [คู่มือเสริม PDF 11 หน้า](/api/content/downloads/guide-github-vercel.pdf)

## 0. เส้นทางของเว็บหนึ่งเว็บ

<div class="logo-strip"><span><img src="/images/logos/git.svg" alt="Git">Git</span><span><img src="/images/logos/github.svg" alt="GitHub">GitHub</span><span><img src="/images/logos/antigravity.svg" alt="Antigravity">Antigravity</span><span><img src="/images/logos/nodedotjs.svg" alt="Node.js">Node.js</span><span><img src="/images/logos/vercel.svg" alt="Vercel">Vercel</span></div>

```mermaid
flowchart LR
  A["โฟลเดอร์ในเครื่อง"] -- "หัวข้อ 1–2 push" --> B["repo บน GitHub"]
  B -- "หัวข้อ 3 clone" --> C["อีกเครื่องหนึ่ง"]
  C -- "หัวข้อ 4 npx serve" --> D["localhost:3000"]
  B -- "หัวข้อ 6 Import" --> E["เว็บจริง .vercel.app"]
  D -- "หัวข้อ 7 แก้แล้ว push" --> B
```

| คำ | ความหมาย |
|---|---|
| **repo** | โฟลเดอร์โปรเจกต์บน GitHub ที่เก็บประวัติการแก้ทุกครั้ง |
| **commit** | บันทึกสถานะไฟล์หนึ่งรุ่น พร้อมข้อความว่าแก้อะไร |
| **push** | ส่ง commit จากเครื่องขึ้น GitHub |
| **clone** | คัดลอก repo จาก GitHub ลงเครื่องพร้อมประวัติ |
| **gh** | GitHub CLI โปรแกรมที่ login บัญชี GitHub ให้ git และ Antigravity |
| **token** | รหัสสำหรับโปรแกรม ใช้แทนการ login ผ่านเบราว์เซอร์ |
| **deploy** | นำเว็บขึ้นเซิร์ฟเวอร์จริงให้ทุกคนเปิดได้ |
| **localhost** | เว็บที่รันอยู่ในเครื่องเรา เปิดได้เฉพาะเครื่องนี้ |

**สิ่งที่ต้องมีก่อนเริ่ม**

| เครื่องมือ | ตรวจด้วย |
|---|---|
| Git | `git --version` |
| Node.js | `node -v` |
| GitHub CLI | `gh --version` |
| บัญชี GitHub ที่ login gh แล้ว | `gh auth status` (หัวข้อ 5) |
| บัญชี Vercel | สมัครที่ vercel.com ด้วย **Continue with GitHub** |

ถ้า `gh auth status` บอกว่ายังไม่ได้ login ให้ทำหัวข้อ 5 ก่อน แล้วกลับมาเริ่มหัวข้อ 1

> [!TIP]
> **กล่อง Allow** คือ Antigravity ขออนุญาตรันคำสั่งนอกพื้นที่ทดลอง อ่านคำสั่งในกล่องก่อนทุกครั้ง ถ้าตรงกับที่สั่ง เลือก **1 Yes, allow this time** แล้วกด **Submit** ถ้าไม่ใช่ เลือก **4 No** แล้วพิมพ์บอกสิ่งที่ต้องการ

## 1. ![GitHub](/images/logos/github.svg)สร้าง repo ใหม่บน GitHub

repo คือโฟลเดอร์โปรเจกต์ที่เก็บบน GitHub พร้อมประวัติการแก้ทุกครั้ง ใช้แบ่งปันงานและเป็นต้นทางให้ Vercel นำขึ้นเว็บ
ทาง A ให้ Antigravity สร้างด้วยคำสั่ง `gh repo create` ไม่ต้องสลับหน้าจอ ทาง B สร้างเองบนเว็บ GitHub ได้ผลเหมือนกัน

**ทาง A · ใน Antigravity** (คำสั่งเดียวทำหัวข้อ 1 และ 2 ให้พร้อมกัน)

1. เปิด Antigravity → **Open Folder** → เลือกโฟลเดอร์เว็บ (ตัวอย่าง `room-schedule-demo`)
2. คลิกช่องแชตด้านล่าง วางคำสั่งนี้ (เปลี่ยนชื่อ repo เป็นของท่าน) แล้วกด **Enter**
3. กล่อง **Allow** `gh auth status` ขึ้น → เลือก **1 Yes, allow this time** → **Submit**
4. กล่อง **Allow** `gh repo create … --push` ขึ้น → ทำแบบเดียวกัน
5. AI ตอบที่อยู่ repo → คลิกลิงก์เพื่อเปิดดูใน GitHub

```prompt
โฟลเดอร์นี้คือเว็บตารางห้องประชุม (index.html, style.css, app.js, room-bookings.csv) ช่วยนำขึ้น GitHub: 1) สร้าง repo ใหม่ชื่อ room-schedule-demo แบบ Public ในบัญชีที่ gh เข้าสู่ระบบไว้ ด้วยคำสั่ง gh repo create 2) git init สร้าง commit แรกด้วยข้อความภาษาไทยสั้น ๆ แล้ว push ขึ้น repo นั้นที่กิ่ง main ห้ามแก้ไฟล์ในโฟลเดอร์ เสร็จแล้วบอกที่อยู่ repo และผลของ git status
```

![กดครั้งที่ 1: อนุญาต gh auth status ให้ AI ตรวจบัญชี](/images/guide/g1b-allow-gh-status.png)

![กดครั้งที่ 2: อนุญาต gh repo create สร้าง repo และ push](/images/guide/g1c-allow-repo-create.png)

![ผล: ที่อยู่ repo, commit แรก 331217f และ git status สะอาด](/images/guide/g1d-repo-created.png)

**ทาง B · บนเว็บ GitHub**

1. เข้า github.com → ปุ่ม **+** มุมขวาบน → **New repository**
2. ช่อง **Repository name** พิมพ์ `room-schedule-demo`
3. เลือก **Public** และไม่ติ๊ก **Add a README** เพราะจะส่งไฟล์จากเครื่องเข้าไป
4. กด **Create repository** → คัดลอก URL ที่ลงท้าย `.git` ไปใช้ในหัวข้อ 2

| อาการ | วิธีแก้ |
|---|---|
| `gh` is not recognized | ยังไม่ได้ติดตั้ง GitHub CLI ติดตั้งแล้วปิดเปิด Antigravity ใหม่ |
| AI บอกว่า `not logged in` | ทำหัวข้อ 5 login gh ก่อน แล้วสั่งคำสั่งเดิมอีกครั้ง |
| `Name already exists on this account` | มี repo ชื่อนี้แล้ว เปลี่ยนชื่อในคำสั่ง เช่น `room-schedule-demo-2` |

## 2. นำไฟล์เข้า repo: add → commit → push

การส่งไฟล์ขึ้น GitHub มี 3 จังหวะ: `git add` เลือกไฟล์ `git commit` บันทึกเป็นรุ่นพร้อมข้อความ และ `git push` ส่งขึ้น GitHub
คำสั่งในหัวข้อ 1 ให้ AI ทำ 3 จังหวะนี้แล้ว หัวข้อนี้อธิบายว่า AI รันอะไร และวิธีส่งไฟล์รอบถัดไปเมื่อแก้งาน

```mermaid
flowchart LR
  A["แก้ไฟล์"] --> B["git add<br/>เลือกไฟล์"] --> C["git commit<br/>บันทึกรุ่น + ข้อความ"] --> D["git push<br/>ส่งขึ้น GitHub"]
```

คำสั่งเทียบเท่าที่ AI รันให้ (ครั้งแรก)

```powershell
git init
git add .
git commit -m "เริ่มต้นโปรเจกต์เว็บตารางห้องประชุม"
gh repo create room-schedule-demo --public --source . --push
```

ครั้งถัดไป เมื่อแก้ไฟล์แล้ว

```powershell
git add .
git commit -m "แก้หัวข้อหน้าเว็บ"
git push
```

**ส่งไฟล์รอบถัดไปด้วย Antigravity**

1. แก้ไฟล์ให้เสร็จ และตรวจในเครื่องก่อน (หัวข้อ 4)
2. พิมพ์ในแชต `commit ด้วยข้อความ "…" แล้ว push ขึ้น GitHub`
3. กล่อง **Allow** `git push` → **1 Yes, allow this time** → **Submit**
4. เปิดหน้า repo บน GitHub กด **F5** เห็นข้อความ commit ใหม่ด้านบน

![repo บน GitHub หลัง push ครั้งแรก: 6 ไฟล์ และข้อความ commit](/images/guide/g2a-repo-files.png)

**ทาง B · อัปโหลดผ่านเว็บ GitHub** เหมาะกับไฟล์ไม่กี่ไฟล์ ถ้ามีโฟลเดอร์ย่อยหรือแก้บ่อย ใช้ทาง A

1. เปิดหน้า repo → **Add file** → **Upload files**
2. ลากไฟล์ทั้งหมดจากโฟลเดอร์มาวาง
3. ช่อง **Commit changes** พิมพ์ข้อความสั้น ๆ → กด **Commit changes**

**ดูประวัติว่าแก้อะไรไปบ้าง**

1. หน้า repo บน GitHub → คลิก **Commits** (ไอคอนนาฬิกาเหนือรายการไฟล์)
2. คลิกข้อความ commit ที่ต้องการ บรรทัด**สีแดง**คือของเดิมที่ถูกลบ บรรทัด**สีเขียว**คือของใหม่
3. ในเครื่องสั่ง AI ว่า `แสดงประวัติ commit` หรือพิมพ์ `git log --oneline`

```text
7798515 แก้หัวข้อหน้าเว็บ
331217f เริ่มต้นโปรเจกต์เว็บตารางห้องประชุม
```

> [!WARNING]
> ห้าม push ไฟล์ลับ เช่น `.env` รหัสผ่าน หรือ token ให้ใส่ชื่อไฟล์เหล่านี้ใน `.gitignore` ก่อน commit ถ้า push ไปแล้ว การลบไฟล์ภายหลังไม่พอ ต้องเปลี่ยนรหัสนั้นทิ้ง

## 3. clone repo ลงเครื่อง

clone คือการคัดลอก repo จาก GitHub ลงเครื่องพร้อมประวัติทั้งหมด ใช้เมื่อเปลี่ยนเครื่อง หรือเริ่มงานจาก template ของผู้อื่น
โฟลเดอร์ที่ clone มา push กลับได้ทันที ถ้าบัญชีที่ login gh มีสิทธิ์ใน repo นั้น

1. เปิดหน้า repo บน GitHub → กดปุ่มสีเขียว **Code**
2. แท็บ **Local** → **HTTPS** → กดไอคอนคัดลอกท้าย URL
3. สร้างโฟลเดอร์ว่างใหม่ (ตัวอย่าง `clone-test`) → เปิดใน Antigravity ด้วย **Open Folder**
4. วางคำสั่งนี้ แทน URL ด้วยที่คัดลอกมา → **Enter**
5. กล่อง **Allow** `git clone` → **1 Yes, allow this time** → **Submit**
6. อ่านรายชื่อไฟล์และคำสั่งรันที่ AI ตอบ

![ปุ่ม Code → HTTPS → ไอคอนคัดลอก URL](/images/guide/g3a-code-button.png)

```prompt
clone โปรเจกต์จาก https://github.com/babankbro/room-schedule-demo.git ลงในโฟลเดอร์นี้ แล้วบอกว่าได้ไฟล์อะไรบ้าง และโปรเจกต์นี้ต้องรันด้วยคำสั่งใด ยังไม่ต้องรันและยังไม่ต้องแก้ไฟล์
```

![กล่อง Allow สำหรับ git clone](/images/guide/g3c-allow-clone.png)

![ผล: ได้ 6 ไฟล์ และ AI บอกให้รันด้วย npx serve](/images/guide/g3d-clone-reply.png)

คำสั่งเทียบเท่าใน Terminal

```powershell
git clone https://github.com/babankbro/room-schedule-demo.git
```

| อาการ | วิธีแก้ |
|---|---|
| ไฟล์ไปอยู่ในโฟลเดอร์ซ้อน `clone-test/room-schedule-demo` | ปกติของ `git clone` ถ้าต้องการให้ลงโฟลเดอร์ปัจจุบัน สั่งว่า clone ลงโฟลเดอร์นี้ หรือใช้ `git clone URL .` |
| `Repository not found` | URL ผิด หรือ repo เป็น Private และบัญชีที่ login ไม่มีสิทธิ์ |

## 4. ![Node.js](/images/logos/nodedotjs.svg)รัน repo ด้วย node ผ่าน Antigravity

เว็บที่อ่านไฟล์ CSV ต้องเปิดผ่านเว็บเซิร์ฟเวอร์ ดับเบิลคลิก `index.html` ไม่ได้ เพราะเบราว์เซอร์กันการอ่านไฟล์จาก `file://`
Node.js มีคำสั่ง `npx serve` เปิดเว็บเซิร์ฟเวอร์ชั่วคราวที่ `http://localhost:3000` โดยไม่ต้องติดตั้งอะไรเพิ่มในโปรเจกต์

1. เปิดโฟลเดอร์ที่ clone มาใน Antigravity → วางคำสั่งนี้ → **Enter**
2. กล่อง **Allow** `npx --yes serve` → **1 Yes, allow this time** → **Submit**
3. ถ้าขึ้นกล่องซ้ำเป็น `npx.cmd` แปลว่า AI แก้ปัญหา PowerShell ให้เอง → อนุญาตอีกครั้ง
4. AI ตอบลิงก์ `http://localhost:3000` → คลิกลิงก์ หรือพิมพ์ในเบราว์เซอร์
5. ใช้เสร็จ พิมพ์ในแชต `หยุดเว็บเซิร์ฟเวอร์`

```prompt
รันเว็บนี้ด้วย node โดยใช้คำสั่ง npx serve ในโฟลเดอร์นี้ ให้เว็บทำงานค้างไว้ แล้วบอกที่อยู่ localhost ที่ฉันต้องเปิดในเบราว์เซอร์ และบอกวิธีหยุดเว็บเมื่อใช้เสร็จ
```

![กล่อง Allow แรก: npx --yes serve](/images/guide/g4a-allow-npx.png)

![AI เปลี่ยนเป็น npx.cmd เมื่อ PowerShell บล็อก npx.ps1](/images/guide/g4c-allow-npx-cmd.png)

![ผล: ที่อยู่ localhost และวิธีหยุดเว็บ 2 วิธี](/images/guide/g4d-run-reply.png)

![เว็บที่ http://localhost:3000 อ่าน CSV ได้ครบ 40 รายการ](/images/guide/g4b-localhost.png)

![สั่ง หยุดเว็บเซิร์ฟเวอร์ แล้ว AI ปิดพอร์ต 3000 ให้](/images/guide/g4e-stop-server.png)

| อาการ | วิธีแก้ |
|---|---|
| `npx.ps1 cannot be loaded` | PowerShell ห้ามรันสคริปต์ ใช้ `npx.cmd serve` แทน |
| `port 3000 is in use` | มีเว็บอื่นรันค้าง สั่งหยุดก่อน หรือใช้พอร์ตที่ serve เสนอ |

## 5. เชื่อม gh กับบัญชี GitHub และสร้าง token

gh (GitHub CLI) ทำให้ git และ Antigravity ใช้บัญชี GitHub ได้ เช่น สร้าง repo และ push โดยไม่ต้องกรอกรหัสทุกครั้ง
login ครั้งเดียวต่อเครื่อง วิธีเบราว์เซอร์ง่ายที่สุด ถ้าเปิดเบราว์เซอร์ไม่ได้หรือใช้เครื่องร่วมกัน ใช้ token

**ขั้นที่ 1 · ตรวจว่าเชื่อมแล้วหรือยัง**

1. เปิด **Windows PowerShell** หรือ Terminal ใน Antigravity
2. พิมพ์ `gh auth status` → **Enter**
3. เห็น **✓ Logged in to github.com account …** และ scope มี `repo` แปลว่าพร้อมใช้ ข้ามไปขั้นที่ 4

![เครื่องที่เชื่อมแล้ว: ชื่อบัญชี โปรโตคอล https และ scope gist, read:org, repo](/images/guide/g5a-gh-status.png)

**ขั้นที่ 2 · login ครั้งแรก (วิธีเบราว์เซอร์)**

1. พิมพ์ `gh auth login` → **Enter**
2. **Where do you use GitHub?** → เลือก **GitHub.com** ด้วยลูกศร → **Enter**
3. **preferred protocol** → **HTTPS**
4. **Authenticate Git with your GitHub credentials?** → **Y**
5. **How would you like to authenticate?** → **Login with a web browser**
6. จดรหัส 8 ตัวที่ขึ้นบนจอ (one-time code) → กด **Enter**
7. เบราว์เซอร์เปิดหน้า `github.com/login/device` → วางรหัส → **Continue**
8. กด **Authorize github** ยืนยันด้วยรหัสผ่านหรือ passkey ของท่านเอง
9. กลับ Terminal เห็น **✓ Logged in as …** แล้วตรวจซ้ำด้วย `gh auth status`

![คำถามแรกของ gh auth login](/images/guide/g5b-gh-login.png)

**ขั้นที่ 3 · สร้าง token (Personal access token แบบ classic)**

token มีสิทธิ์ตาม scope ที่ติ๊ก จึงเลือกเท่าที่ gh ต้องใช้ (`repo` `read:org` `gist`) ตั้งวันหมดอายุ และห้ามส่งต่อให้ใคร

1. github.com → รูปโปรไฟล์มุมขวาบน → **Settings**
2. เมนูซ้ายล่างสุด → **Developer settings**
3. **Personal access tokens** → **Tokens (classic)** → **Generate new token** → **Generate new token (classic)**
4. ช่อง **Note** ตั้งชื่อให้จำได้ เช่น `gh-workshop` · **Expiration** เลือก **7** หรือ **30 days**
5. ติ๊ก **repo** · **read:org** (อยู่ใต้ admin:org) · **gist** ไม่ต้องติ๊กอย่างอื่น
6. เลื่อนลงล่างสุด กด **Generate token**
7. กดไอคอนคัดลอก token ที่ขึ้นต้น `ghp_` ทันที GitHub แสดงครั้งเดียว
8. Terminal: `gh auth login` → GitHub.com → HTTPS → Y → **Paste an authentication token** → วาง → **Enter**
9. ตรวจด้วย `gh auth status` เห็นชื่อบัญชีและ scope ครบ

![ฟอร์ม New personal access token (classic): ช่อง Note และ Expiration](/images/guide/g5c-token-form.png)

![ติ๊ก scope repo, read:org และ gist](/images/guide/g5d-token-scopes.png)

![ปุ่ม Generate token ท้ายหน้า (ภาพนี้กรอกฟอร์มให้ดูเท่านั้น ไม่ได้กด Generate จริง)](/images/guide/g5e-token-generate.png)

อีกวิธี ส่ง token จากไฟล์ แล้วลบไฟล์ทิ้งทันทีหลังใช้

```powershell
gh auth login --with-token < token.txt
del token.txt
```

> [!WARNING]
> ห้ามวาง token ในแชต AI ในไฟล์โปรเจกต์ หรือ commit ขึ้น GitHub ถ้าหลุด ให้กด **Delete** ที่หน้า Tokens (classic) ทันที เครื่องที่ใช้ร่วมกัน เมื่อเสร็จงานให้พิมพ์ `gh auth logout`

**ขั้นที่ 4 · สั่ง push**

```powershell
gh auth setup-git
git push
```

ใน Antigravity พิมพ์ `push ขึ้น GitHub` แล้วอนุญาตกล่อง `git push` ได้ผลเหมือนกัน (ภาพในหัวข้อ 7)

| อาการ | วิธีแก้ |
|---|---|
| Antigravity รัน `gh auth login` แล้วค้าง | คำสั่งนี้ต้องตอบคำถาม ให้พิมพ์ใน Terminal เอง |
| push แล้ว `403` หรือ `Permission denied` | บัญชีที่ login ไม่มีสิทธิ์ใน repo ตรวจชื่อด้วย `gh auth status` |
| มีหลายบัญชี | `gh auth switch` เลือกบัญชีที่ใช้ |

## 6. ![Vercel](/images/logos/vercel.svg)นำ repo ขึ้น Vercel เป็นเว็บจริง

Vercel นำ repo บน GitHub ขึ้นเป็นเว็บที่ทุกคนเปิดได้ ที่อยู่ `ชื่อโปรเจกต์.vercel.app` ฟรีในแผน Hobby
เมื่อเชื่อม repo แล้ว ทุกครั้งที่ push ขึ้นกิ่ง main Vercel จะ deploy ใหม่ให้เอง (หัวข้อ 7)

1. เข้า vercel.com → **Log In** → **Continue with GitHub** ใช้บัญชีเดียวกับ repo
2. หน้า Dashboard กด **Create New** มุมขวาบน → **Project** (หรือ **Import** ในกล่อง New repositories detected)
3. หน้า **Import Git Repository** กด **Import** ที่แถว `room-schedule-demo`
4. ไม่เห็น repo: กด **Adjust GitHub App Permissions** แล้วอนุญาต repo นั้น
5. หน้า **New Project** ตรวจ Project Name · Application Preset **Other** · Root Directory `./`
6. กด **Deploy** รอไม่กี่วินาที จนขึ้น **Deployed to Production**
7. กด **Visit** เปิดเว็บจริง คัดลอกที่อยู่ส่งให้ผู้อื่นได้

![Dashboard: ปุ่ม Create New มุมขวาบน หรือ Import](/images/guide/g6a-vercel-create-new.png)

![กด Import ที่ repo ของงาน](/images/guide/g6b-vercel-import-list.png)

![ตรวจค่าแล้วกด Deploy](/images/guide/g6c-vercel-configure.png)

![Deployed to Production → กด Visit](/images/guide/g6d-vercel-deployed.png)

![เว็บจริงที่ https://room-schedule-demo.vercel.app](/images/guide/g6e-live-site.png)

| อาการ | วิธีแก้ |
|---|---|
| เปิดเว็บแล้ว 404 | `index.html` ต้องอยู่ที่ Root Directory ถ้าอยู่ในโฟลเดอร์ย่อย ให้แก้ Root Directory |
| ข้อมูล CSV ไม่ขึ้น แต่ในเครื่องขึ้น | Vercel แยกตัวพิมพ์เล็กใหญ่ ชื่อไฟล์ในโค้ดต้องตรงกับชื่อไฟล์จริง |

## 7. แก้เว็บ → push → ดู Vercel เปลี่ยนเอง

เมื่อ repo เชื่อมกับ Vercel แล้ว งานประจำมีแค่ แก้ → ดูในเครื่อง → commit และ push ไม่ต้องกด Deploy เอง
สั่งแก้กับ commit แยกกัน 2 คำสั่ง เพื่อให้มีจังหวะตรวจผลที่ localhost ก่อนส่งขึ้นเว็บจริง

**คำสั่งที่ 1 · แก้เว็บ แล้วตรวจที่ localhost**

1. เปิด Antigravity ที่โฟลเดอร์ที่ clone มา และให้ `npx serve` รันอยู่ (หัวข้อ 4)
2. วางคำสั่งแก้ ต่อท้ายว่า **ยังไม่ต้อง commit** → **Enter**
3. อ่านคำตอบ: ไฟล์ใด บรรทัดใด กด **Review** ดูส่วนที่เปลี่ยนได้
4. รีเฟรช `http://localhost:3000` ด้วย **F5** ตรวจว่าหัวข้อเปลี่ยนตามที่สั่ง ถ้ายังไม่ถูก สั่งแก้ต่อจนพอใจ

```prompt
แก้หัวข้อหน้าเว็บใน index.html ทั้ง <title> และ <h1> จาก "ตารางการใช้ห้องประชุมรายสัปดาห์" เป็น "ตารางการใช้ห้องประชุมรายสัปดาห์ (ฉบับแก้ไข)" ยังไม่ต้อง commit
```

![AI แก้ 2 บรรทัด (title และ h1) · 1 file changed +2 −2 · ยังไม่ commit](/images/guide/g7b-edit-reply.png)

![ที่ localhost หัวข้อเปลี่ยนแล้ว แต่เว็บจริงยังเป็นแบบเดิม](/images/guide/g7-localhost-edited.jpg)

> [!TIP]
> คำว่า **ยังไม่ต้อง commit** ทำให้ AI แก้ไฟล์อย่างเดียว เราจึงตรวจก่อนได้ ถ้าไม่ใส่ AI บางครั้ง commit และ push ต่อเลย

**คำสั่งที่ 2 · commit และ push**

1. วางคำสั่งที่ 2 → **Enter**
2. กล่อง **Allow push commit to GitHub?** `git push` → **1 Yes, allow this time** → **Submit**
3. AI ตอบหมายเลข commit (`7798515`) และ `main -> origin/main`
4. รอประมาณ 1 นาที เปิด GitHub → repo → **Commits** เห็น ✓ 1/1 คือ Vercel deploy ผ่าน
5. เปิด `https://room-schedule-demo.vercel.app` กด **F5** หัวข้อเปลี่ยนแล้ว

```prompt
commit ด้วยข้อความ "แก้หัวข้อหน้าเว็บ" แล้ว push ขึ้น GitHub
```

![กล่อง Allow สำหรับ git push](/images/guide/g7d-allow-push.png)

![ผล: commit 7798515 และ push 331217f..7798515](/images/guide/g7e-push-reply.png)

![หน้า Commits ของ repo: ✓ 1/1 ข้าง commit ใหม่ คือ Vercel deploy ผ่าน](/images/guide/g7f-github-commits.png)

![เว็บจริงก่อนและหลัง push: Vercel deploy ใหม่เองโดยไม่ต้องกดอะไรใน Vercel](/images/guide/g7g-live-before-after.png)

| อาการ | วิธีแก้ |
|---|---|
| เว็บจริงยังเป็นแบบเดิม | รอ 1–2 นาที แล้วกด **Ctrl+F5** เพื่อล้าง cache ของเบราว์เซอร์ |
| หน้า Commits ขึ้น ✗ สีแดง | Vercel build ไม่ผ่าน เปิด Vercel → โปรเจกต์ → **Deployments** อ่าน log แล้วคัดลอกข้อความ error ให้ AI แก้ |
| push แล้ว `rejected` (fetch first) | บน GitHub มี commit ใหม่กว่า สั่ง AI ให้ `git pull` ก่อน แล้ว push อีกครั้ง |

## สรุปคำสั่ง

ทุกงานในบทนี้สั่งผ่านแชต Antigravity ได้ ตารางนี้มีคำสั่ง git หรือ gh ที่เทียบเท่า สำหรับอ่านกล่อง Allow ให้เข้าใจ

| งาน | พิมพ์ใน Antigravity (ตัวอย่าง) | คำสั่งที่ AI รัน |
|---|---|---|
| ตรวจการเชื่อมบัญชี | ตรวจว่า gh login บัญชีใดอยู่ | `gh auth status` |
| สร้าง repo และส่งไฟล์ครั้งแรก | สร้าง repo ชื่อ … แบบ Public แล้ว push | `git init` · `git add .` · `git commit` · `gh repo create --source . --push` |
| clone | clone โปรเจกต์จาก URL … ลงในโฟลเดอร์นี้ | `git clone URL` |
| รันในเครื่อง | รันเว็บนี้ด้วย npx serve | `npx serve` หรือ `npx.cmd serve` |
| หยุดเว็บ | หยุดเว็บเซิร์ฟเวอร์ | ปิดโปรเซสที่พอร์ต 3000 |
| ดูว่าแก้อะไรไป | แสดง git diff | `git status` · `git diff` |
| ส่งงานที่แก้ | commit ด้วยข้อความ … แล้ว push | `git add .` · `git commit -m` · `git push` |
| ดึงงานล่าสุด | pull งานล่าสุดจาก GitHub | `git pull` |
| login ด้วย token | (พิมพ์เองใน Terminal) | `gh auth login` → Paste an authentication token |

## สรุป

- แยก **แก้** กับ **commit/push** เป็น 2 คำสั่ง จะได้ตรวจที่ localhost ก่อนขึ้นเว็บจริง
- ข้อความ commit สั้นและบอกว่าแก้อะไร ย้อนดูประวัติบน GitHub ได้ง่าย
- อ่านคำสั่งในกล่อง Allow ทุกครั้ง โดยเฉพาะคำสั่งที่ลบไฟล์ หรือ `push --force`
- ใช้ login ผ่านเบราว์เซอร์เป็นหลัก token ใช้เมื่อจำเป็นและตั้งวันหมดอายุเสมอ
