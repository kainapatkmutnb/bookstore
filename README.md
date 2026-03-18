# 📚 Bookstore Web Application (Full CRUD) 🚀

ยินดีต้อนรับสู่โปรเจกต์ Bookstore Web Application! โปรเจกต์นี้ถูกออกแบบมาเพื่อเป็นเครื่องมือชั้นดีสำหรับ **ติวสอบ** โดยเราได้แยกสถาปัตยกรรมออกเป็น **Frontend** (หน้าเว็บ) และ **Backend** (เซิร์ฟเวอร์ API) ซึ่งจะช่วยให้ผู้เรียนเข้าใจหลักการทำงานร่วมกันระหว่างระบบต่างๆ เบื้องต้นได้อย่างชัดเจน

---

## 🛠 Tech Stack (เทคโนโลยีที่ใช้)

- **Backend:** Node.js, Express.js (สำหรับสร้าง RESTful API)
- **Database:** SQLite + Sequelize ORM (จัดการฐานข้อมูลอย่างง่ายโดยไม่ต้องเขียน SQL เองทั้งหมด)
- **Frontend:** Node.js, Express.js (ทำหน้าที่เป็น Web Server รันผ่านพอร์ต 4000)
- **Template Engine:** EJS (ฝังข้อมูลลงในหน้า HTML แท้ๆ)
- **HTTP Client:** Axios (ตัวเอกในการยิงดึงข้อมูลข้ามพอร์ต)

---

## 📂 โครงสร้างของโปรเจกต์ (Folder Structure)

โปรเจกต์ถูกแบ่งออกเป็น 2 โฟลเดอร์หลักอย่างชัดเจน:

```text
bookstore/
├── backend/                  # API Server (รันที่พอร์ต 3000)
│   ├── src/server.js         # ไฟล์หัวใจหลักของ Backend (สร้างเส้นทางเชื่อมระบบและ Database)
│   ├── database.sqlite       # ไฟล์เก็บข้อมูลดิบ (จะถูกสร้างและเขียนขึ้นมาตอนรันโปรแกรม)
│   ├── package.json          # ไฟล์รายชื่อ Dependencies ฝั่งเซิร์ฟเวอร์
│   └── .env                  # ไฟล์ตั้งค่า Environment
│
├── frontend/                 # Web Server (รันที่พอร์ต 4000)
│   ├── src/server.js         # จัดการหน้าเว็บทั้งหมด, เป็นฝั่งที่จะใช้ Axios ยิงคุยกับ Backend
│   ├── views/                # โฟลเดอร์หน้าตาเว็บไซต์ (มี header, footer, และหน้าจอต่างๆ เป็น .ejs)
│   ├── package.json          # ไฟล์รายชื่อ Dependencies ฝั่งหน้าเว็บ
│   └── .env
```

---

## 📖 อธิบายโค้ดสำหรับติวสอบ (Crash Course!)

ผู้สอบมือใหม่ควรรู้จักคอนเซปต์ 3 ตัวนี้ให้แม่นก่อนลงสนามสอบ:

### 1. **Sequelize (ORM สำหรับต่อฐานข้อมูล)**
*พบการใช้งานใน: `backend/src/server.js`*
แทนที่เราจะเขียนคำสั่ง SQL โต้งๆ (เช่น `DELETE FROM Books WHERE id = 1`) เราใช้หลักการเขียนแบบ Object (ORM) เรียกร้องมันแทน เช่น:
- `Book.findAll()` = ดึงหนังสือทั้งหมดจาก Database (เทียบเท่า `SELECT * FROM Books`)
- `Book.findByPk(id)` = ดึงหนังสือเล่มเดียวตาม Primary Key
- `Book.create({ ... })` = เพิ่มหนังสือใหม่ลง Database (เทียบเท่า `INSERT INTO...`)
- `Book.destroy({ where: { id: ... }})` = ลบหนังสือออก

### 2. **Express.js (การสร้างเส้นทาง / Routes)**
- **Express** คือตัวรับและส่งข้อมูลของฝั่ง Node.js ที่คอยฟังเวลาใครเข้ามาคลิกลิงก์ต่างๆ
- ฝั่ง **Backend** ทำตัวเป็น API ล้วนๆ: เมื่อคนยื่นขอมา จะตอบกลับมาเป็น JSON (ตัวหนังสือเพียวๆ) `res.json(books)`
- ฝั่ง **Frontend** ทำหน้าที่สร้างเว็บ: เมื่อคนย้ายมาหน้าหนังสือ จะทำการปั้นหน้าด้วย EJS `res.render('books/list', { books })`

### 3. **Axios (การส่งคำขอข้ามหน้าต่าง Server)**
*พบการใช้งานใน: `frontend/src/server.js`*
- Frontend มีหน้าที่แสดงผลเว็บ แต่จำไว้ว่า **มันไม่มี Database ให้ต่อ!** 
- ดังนั้นเมื่อหน้าเว็บอยากได้ข้อมูลหนังสือ หรืออยากเพิ่มข้อมูล Frontend จึงต้องใช้ `axios` ยิง POST/GET ข้ามไปหาฝั่ง Backend เพื่อเอาข้อมูลมาใช้งานต่อ

---

## 🚀 วิธีติดตั้งและรันโปรเจกต์แบบคู่ขนาน (How to run)

เนื่องจากระบบถูกแยก Backend และ Frontend คุณต้องเปิด Terminal ขึ้นมา 2 หน้าต่างคู่กัน:

### 1. รัน Backend (รันระบบฐานข้อมูลเป็น API)
เปิด Terminal ที่ 1 ไปที่โฟลเดอร์ `backend`
```bash
cd backend
npm install
npm start
```
> เซิร์ฟเวอร์ API สำเร็จ! กำลังรันรอรับข้อมูลที่ `http://localhost:3000`

### 2. รัน Frontend (รันหน้าเว็บ)
เปิด Terminal ที่ 2 (หน้าต่างใหม่) ไปที่โฟลเดอร์ `frontend`
```bash
cd frontend
npm install
npm start
```
> หน้าเว็บไซต์พร้อมใช้งาน! เปิดเบราว์เซอร์แล้วเข้าสู่: **`http://localhost:4000`**

---
🎉 **พร้อมใช้งานแล้ว! ลองไล่แกะโค้ดดูได้เลย ขอให้โชคดีและทำคะแนนเต็มในการสอบนะครับ!** 🎉
