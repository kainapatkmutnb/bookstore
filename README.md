# 📚 Bookstore Web Application (Full CRUD) 🚀

ยินดีต้อนรับสู่โปรเจกต์ Bookstore Web Application! โปรเจกต์นี้ถูกออกแบบมาเพื่อเป็นเครื่องมือชั้นดีสำหรับ **ติวสอบ** โดยเราได้แยกสถาปัตยกรรมออกเป็น **Frontend** (หน้าเว็บ) และ **Backend** (เซิร์ฟเวอร์ API) ซึ่งจะช่วยให้ผู้เรียนเข้าใจหลักการทำงานร่วมกันระหว่างระบบต่างๆ เบื้องต้นได้อย่างชัดเจน

---

## 🛠 Tech Stack (เทคโนโลยีที่ใช้)

- **Backend:** Node.js, Express.js (สร้าง API รับส่งข้อมูล)
- **Database:** SQLite + Sequelize ORM (จัดการฐานข้อมูลได้โดยไม่ต้องเขียนคำสั่ง SQL เอง)
- **Frontend:** Node.js, Express.js (รันเว็บเซิร์ฟเวอร์แยกต่างหากรับหน้าที่แค่ Render หน้าเว็บ)
- **Template Engine:** EJS (สำหรับเขียนโค้ด HTML ร่วมกับ Javascript ได้ เช่นใช้ for-loop วนสร้างตาราง)
- **HTTP Client:** Axios (ตัวเอกในการยิงดึงข้อมูลข้ามพอร์ตระหว่างหน้าเว็บและ API)

---

## 📂 โครงสร้างของโปรเจกต์ (Folder Structure)

โปรเจกต์ถูกแบ่งออกเป็น 2 โฟลเดอร์หลักอย่างชัดเจน:

```text
bookstore/
├── backend/                  # API Server (เซิร์ฟเวอร์หลังบ้าน รันที่พอร์ต 3000)
│   ├── src/server.js         # ไฟล์หัวใจหลักของ Backend (สร้างเส้นทาง, จัดการ Model ฐานข้อมูล)
│   ├── database.sqlite       # ไฟล์เก็บข้อมูลดิบ (จะถูกออโต้สร้างขึ้นมาตอนรัน)
│   ├── package.json          # ไฟล์รายชื่อไลบรารีฝั่งเซิร์ฟเวอร์
│   └── .env                  # ไฟล์ตั้งค่าความลับ (Environment variables)
│
├── frontend/                 # Web Server (เซิร์ฟเวอร์หน้าต่างเว็บ รันที่พอร์ต 4000)
│   ├── src/server.js         # ไฟล์หลักของ Frontend (จัดการ Route ฝั่งหน้าเว็บ, ใช้ Axios โทรไปหลังบ้าน)
│   ├── views/                # โฟลเดอร์หน้าตาเว็บไซต์ HTML ที่เขียนครอบด้วย .ejs
│   │   ├── books/              # หน้าฟอร์ม Add, Edit และ List เรียงหนังสือ
│   │   ├── customers/          # ฟอร์มจัดการระบบตั้งลูกค้า
│   │   ├── orders/             # ฟอร์มระบบตระกร้าสั่งซื้อ
│   │   └── partials/           # ส่วนหัว (Header), ท้าย (Footer) ของเว็บ
│   ├── package.json          
│   └── .env
```

---

## 📖 เจาะลึกโค้ดแบบบรรทัดต่อบรรทัด (Crash Course for Beginners!)
เพื่อให้น้องๆ นักศึกษาหรือผู้เริ่มต้นเข้าใจที่มาที่ไปเวลาทำข้อสอบ เราได้แกะโค้ดบางส่วนที่มักจะออกสอบกันบ่อยๆ มาอธิบายให้อ่านแบบเข้าใจง่ายๆ ครับ!

### 1. **การสร้างเส้นทาง (Routing) ด้วย Express.js**
*ไฟล์: `backend/src/server.js`*
เวลาเราเข้าไปที่พาร์ทต่างๆ ของเว็บไซต์ (เช่น เข้าลิงก์ `/api/books`) Express จะเป็นตัวคอยตั้งป้อมรอรับคำสั่งว่า User อยากตั้งเป้าหมายทำอะไร: อ่านหน้าเว็บ (GET), ส่งฟอร์ม (POST), อัปเดตข้อมูล (PUT/PATCH) หรือ ลบทิ้ง (DELETE)

```javascript
/* ตัวอย่างที่ 1: การโหลดข้อมูลทั้งหมด (Method: GET) 
   เมื่อมีคนร้องขอไปที่ URL: /api/books แบบ GET */
app.get('/api/books', async (req, res) => {
  const books = await Book.findAll(); // เรียกใช้ Model Database เพื่อค้นหาทั้งหมด
  res.json(books); // ส่งตอบกลับมาเป็นแพ็กเกจข้อมูลข้อความรูปแบบ JSON (เอาไปใช้ง่ายสุดๆ)
});

/* ตัวอย่างที่ 2: การแอดเพิ่มข้อมูลตัวใหม่ (Method: POST) */
app.post('/api/books', async (req, res) => {
  // รับค่าข้อความที่ผู้ใช้กรอกฟอร์มแล้วส่งเข้ามา (จะเก็บในถุงที่ชื่อว่า req.body)
  const { title, author, price, stock } = req.body; 
  
  // สร้างแล้วบันทึกลง Database อัตโนมัติด้วยคำสั่ง Sequelize create()
  const book = await Book.create({ title, author, price, stock });
  res.status(201).json(book); // 201 หมายถึงรหัส HTTP "Created" (สร้างของใหม่พึ่งเสร็จ!)
});
```
> **✨ ทริคจำก่อนเข้าห้องสอบ:** <br> `req (Request)` = สิ่งที่ User(ผู้ใช้งาน) "ร้องขอแล้วส่งมา" <br>`res (Response)` = สิ่งที่ Server "ตอบกลับ" ส่งคืนไปให้

### 2. **Sequelize (เครื่องมือใช้คอยต่อฐานข้อมูลหรือ ORM)**
ข้อสอบชอบถามว่า ORM คืออะไร? มันคือตัวช่วยให้เราเอาคำสั่งที่คุ้นเคยในตัวหนังสือ JavaScript ไปพูดคุยกับ DataBase แทนที่เราจะต้องไปนั่งพิมพ์คำสั่ง SQL โต้งๆ (ช่วยประหยัดเวลามาก)

```javascript
// ประกาศสร้างหน้าตาโครงร่างของตาราง (Model Definitions) ใน Database
const Book = sequelize.define('Book', {
  title: { type: DataTypes.STRING, allowNull: false }, // ตั้งคอลัมน์เก็บข้อความตัวหนักๆ (ห้ามว่าง!)
  price: { type: DataTypes.FLOAT, allowNull: false },  // ตั้งคอลัมน์เก็บราคา (ต้องเก็บได้ทศนิยม FLOAT)
});
```

ส่วนวิธีดึงของออกมาใช้ในฐานข้อมูล:
- **ค้นหามาทั้งหมด** 👉 `await Book.findAll()`
- **ค้นหาเจาะแค่ 1 ตัวด้วยเลขไอดี** 👉 `await Book.findByPk(1)`
- **แก้ไขของเก่า** 👉 `await Book.update({ title: "New Name" }, { where: { id: 1 } })`
- **ลบทิ้ง!** 👉 `await Book.destroy({ where: { id: 1 } })`

### 3. **Axios (พระเอกของงานยิงดึงข้อมูลข้ามพอร์ต)**
*ไฟล์: `frontend/src/server.js`*
เพราะเราแบ่งและแยกระบบกันทำงาน Frontend จึงไม่มีคลังฐานข้อมูลเก็บของแล้ว.. มันเลยต้องใช้ `axios` ยิงดึงข้ามเซิร์ฟเวอร์ครับ!

```javascript
app.get('/books', async (req, res) => {
  try {
    // สั่ง Axios นั่งแท็กซี่ถือสายไปเอาข้อมูลที่หน้าบ้าน Backend (Port 3000) มาให้หน่อย
    const response = await axios.get(`http://localhost:3000/api/books`);
    
    // พอได้ข้อมูล JSON กลับมา (จาก response.data) ก็จัดการ Render ลงหน้าจอ 'books/list'  
    res.render('books/list', { books: response.data });
  } catch (error) {
    res.send('เกิดข้อผิดพลาดในการดึงข้อมูล (API ไม่ตอบสนอง)');
  }
});
```

### 4. **การแสดงผล EJS ในหน้า HTML (การเอาตัวแปรมาแทรกในหน้าเว็บ)**
*ไฟล์: `frontend/views/books/list.ejs`*
EJS คือไฟล์หน้าตาเสมือน HTML ทั่วๆ ไป แต่ความเด็ดคือมันให้สิทธิ์เราฝังโค้ดและสูตรคำนวณคณิตศาสตร์แบบตัวแปร JS เข้าลงไปคลุกเคล้าได้! (โดยจะอยู่ท่ามกลางแท็ก `<% ... %>`)

```html
<!-- เครื่องหมาย -% หมายถึงให้รวมโค้ด Template หน้า Header จากที่อื่นมาแปะแทน -->
<%- include('../partials/header') %>

<!-- นี่คือการ Loop ลิสต์จากฐานข้อมูลหนังสือที่ดึงมาทีละบรรทัดเพื่อสร้างตาราง -->
<% books.forEach(book => { %>
  <tr>
    <!-- เครื่องหมาย <%=" คือการ สั่งปรินต์ค่าตรงๆ ออกมาหน้าจอ HTML -->
    <td><%= book.title %></td>
    <td><%= book.price.toFixed(2) %></td>
    <td>
       <!-- การสร้างปุ่มลบ คือการคลิกแล้วยิงคำขอ POST ชี้เป้าไปที่ Path ลบ ID นั้นๆ -->
       <form action="/books/delete/<%= book.id %>" method="POST">
         <button type="submit">Delete Book 🗑</button>
       </form>
    </td>
  </tr>
<% }) %>
```

---

## 🚀 วิธีติดตั้งและรันโปรเจกต์คู่ขนาน (How to run)

คุณจะต้องเปิดหน้าต่าง Terminal ขึ้นมาใช้งานจริงๆ ทั้งหมด **2 หน้าต่างตู้เย็น** (ให้เป็น Backend 1, และ Frontend 1 คอยรับหน้ากัน!):

### 1. เปิดสวิตช์ระบบหลังบ้าน (API Backend)
เปิด Terminal เบอร์ 1 ย้ายไปที่โฟลเดอร์ `backend`
```bash
cd backend
npm install
npm start
```
> รอจนตัวหนังสือเด้งเตือนว่าเซิร์ฟเวอร์รันเรียบร้อยที่พอร์ต `3000`

### 2. เปิดสวิตช์ระบบหน้าบ้าน (Browser Frontend)
เปิด Terminal เบอร์ 2 ย้ายไปที่โฟลเดอร์ `frontend`
```bash
cd frontend
npm install
npm start
```
> เมื่อเด้งขึ้นสำเร็จว่าอยู่ที่ `4000` แล้ว ลองเปิดหน้า Browser เช่น Chrome เข้าส่องผลงานดูได้เลยตลอดที่ลิงก์: **`http://localhost:4000`**

---
🎉 **พร้อมใช้งานแล้วสำหรับการซ้อมลุยข้อสอบจริง! ลองไล่แกะแก้ไขโค้ดดูได้ตามสบายแล้วเซพดูผลนะ ขอให้ทุกคนหวดคะแนนเต็มในการสอบครับ! 📚✌️** 🎉
