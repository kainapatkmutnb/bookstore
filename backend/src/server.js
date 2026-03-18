require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const { Sequelize, DataTypes } = require('sequelize');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_FILE || './database.sqlite',
  logging: false
});

// Models
const Book = sequelize.define('Book', {
  title: { type: DataTypes.STRING, allowNull: false },
  author: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
  stock: { type: DataTypes.INTEGER, allowNull: false }
});

const Customer = sequelize.define('Customer', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false }
});

const Order = sequelize.define('Order', {
  totalPrice: { type: DataTypes.FLOAT, allowNull: false },
  books: { type: DataTypes.TEXT, allowNull: true }
});

Customer.hasMany(Order, { foreignKey: 'customerId' });
Order.belongsTo(Customer, { foreignKey: 'customerId' });

sequelize.sync({ force: false }).then(() => {
  console.log('Database synced');
});

// ==========================================
// API Routes (JSON outputs) - FULL CRUD
// ==========================================

// --- Books API ---
app.get('/api/books', async (req, res) => {
  const books = await Book.findAll();
  res.json(books);
});

app.get('/api/books/:id', async (req, res) => {
  const book = await Book.findByPk(req.params.id);
  res.json(book);
});

app.post('/api/books', async (req, res) => {
  try {
    const { title, author, price, stock } = req.body;
    const book = await Book.create({ title, author, price, stock });
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/books/:id', async (req, res) => {
  try {
    const { title, author, price, stock } = req.body;
    await Book.update({ title, author, price, stock }, { where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/books/:id', async (req, res) => {
  try {
    await Book.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// --- Customers API ---
app.get('/api/customers', async (req, res) => {
  const customers = await Customer.findAll();
  res.json(customers);
});

app.get('/api/customers/:id', async (req, res) => {
  const customer = await Customer.findByPk(req.params.id);
  res.json(customer);
});

app.post('/api/customers', async (req, res) => {
  try {
    const { name, email } = req.body;
    const customer = await Customer.create({ name, email });
    res.status(201).json(customer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/customers/:id', async (req, res) => {
  try {
    const { name, email } = req.body;
    await Customer.update({ name, email }, { where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/customers/:id', async (req, res) => {
  try {
    // Delete associated orders as well
    await Order.destroy({ where: { customerId: req.params.id }});
    await Customer.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// --- Orders API ---
app.get('/api/orders', async (req, res) => {
  const orders = await Order.findAll({ include: Customer });
  res.json(orders);
});

app.get('/api/orders/:id', async (req, res) => {
  const order = await Order.findByPk(req.params.id, { include: Customer });
  res.json(order);
});

app.post('/api/orders', async (req, res) => {
  try {
    const { customerId, bookIds } = req.body;
    let selectedBooks = [];
    
    if (Array.isArray(bookIds)) {
      selectedBooks = await Book.findAll({ where: { id: bookIds } });
    } else if (bookIds) {
      selectedBooks = await Book.findAll({ where: { id: [bookIds] } });
    }

    let totalPrice = 0;
    let bookDetails = [];
    
    selectedBooks.forEach(book => {
      totalPrice += book.price;
      bookDetails.push(book.title);
    });

    const order = await Order.create({
      customerId,
      totalPrice,
      books: JSON.stringify(bookDetails)
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/orders/:id', async (req, res) => {
  try {
    const { customerId, bookIds } = req.body;
    let selectedBooks = [];
    
    if (Array.isArray(bookIds)) {
      selectedBooks = await Book.findAll({ where: { id: bookIds } });
    } else if (bookIds) {
      selectedBooks = await Book.findAll({ where: { id: [bookIds] } });
    }

    let totalPrice = 0;
    let bookDetails = [];
    
    selectedBooks.forEach(book => {
      totalPrice += book.price;
      bookDetails.push(book.title);
    });

    await Order.update({
      customerId,
      totalPrice,
      books: JSON.stringify(bookDetails)
    }, { where: { id: req.params.id } });

    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/orders/:id', async (req, res) => {
  try {
    await Order.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend API Server is running on http://localhost:${PORT}`);
});
