require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const API_URL = process.env.API_URL || 'http://localhost:3000/api';

app.use(bodyParser.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// ==========================================
// Frontend Routes (FULL CRUD)
// ==========================================

app.get('/', (req, res) => {
  res.redirect('/books');
});

// --- Books ---
app.get('/books', async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/books`);
    res.render('books/list', { books: response.data });
  } catch (error) {
    res.send('Error fetching books');
  }
});

app.get('/books/add', (req, res) => {
  res.render('books/add');
});

app.post('/books/add', async (req, res) => {
  try {
    await axios.post(`${API_URL}/books`, req.body);
    res.redirect('/books');
  } catch (error) {
    res.send('Error adding book');
  }
});

app.get('/books/edit/:id', async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/books/${req.params.id}`);
    if (!response.data) return res.send('Book not found');
    res.render('books/edit', { book: response.data });
  } catch (error) {
    res.send('Error fetching book');
  }
});

app.post('/books/edit/:id', async (req, res) => {
  try {
    await axios.put(`${API_URL}/books/${req.params.id}`, req.body);
    res.redirect('/books');
  } catch (error) {
    res.send('Error updating book');
  }
});

app.post('/books/delete/:id', async (req, res) => {
  try {
    await axios.delete(`${API_URL}/books/${req.params.id}`);
    res.redirect('/books');
  } catch (error) {
    res.send('Error deleting book');
  }
});

// --- Customers ---
app.get('/customers', async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/customers`);
    res.render('customers/list', { customers: response.data });
  } catch (error) {
    res.send('Error fetching customers');
  }
});

app.get('/customers/add', (req, res) => {
  res.render('customers/add');
});

app.post('/customers/add', async (req, res) => {
  try {
    await axios.post(`${API_URL}/customers`, req.body);
    res.redirect('/customers');
  } catch (error) {
    res.send('Error adding customer');
  }
});

app.get('/customers/edit/:id', async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/customers/${req.params.id}`);
    if (!response.data) return res.send('Customer not found');
    res.render('customers/edit', { customer: response.data });
  } catch (error) {
    res.send('Error fetching customer');
  }
});

app.post('/customers/edit/:id', async (req, res) => {
  try {
    await axios.put(`${API_URL}/customers/${req.params.id}`, req.body);
    res.redirect('/customers');
  } catch (error) {
    res.send('Error updating customer');
  }
});

app.post('/customers/delete/:id', async (req, res) => {
  try {
    await axios.delete(`${API_URL}/customers/${req.params.id}`);
    res.redirect('/customers');
  } catch (error) {
    res.send('Error deleting customer');
  }
});

// --- Orders ---
app.get('/orders', async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/orders`);
    res.render('orders/list', { orders: response.data });
  } catch (error) {
    res.send('Error fetching orders');
  }
});

app.get('/orders/add', async (req, res) => {
  try {
    const customersRes = await axios.get(`${API_URL}/customers`);
    const booksRes = await axios.get(`${API_URL}/books`);
    res.render('orders/add', { customers: customersRes.data, books: booksRes.data });
  } catch (error) {
    res.send('Error fetching data for order form');
  }
});

app.post('/orders/add', async (req, res) => {
  try {
    await axios.post(`${API_URL}/orders`, req.body);
    res.redirect('/orders');
  } catch (error) {
    res.send('Error adding order');
  }
});

app.get('/orders/edit/:id', async (req, res) => {
  try {
    const orderRes = await axios.get(`${API_URL}/orders/${req.params.id}`);
    const customersRes = await axios.get(`${API_URL}/customers`);
    const booksRes = await axios.get(`${API_URL}/books`);
    
    if (!orderRes.data) return res.send('Order not found');
    
    res.render('orders/edit', { 
      order: orderRes.data,
      customers: customersRes.data, 
      books: booksRes.data 
    });
  } catch (error) {
    res.send('Error fetching order for edit');
  }
});

app.post('/orders/edit/:id', async (req, res) => {
  try {
    await axios.put(`${API_URL}/orders/${req.params.id}`, req.body);
    res.redirect('/orders');
  } catch (error) {
    res.send('Error updating order');
  }
});

app.post('/orders/delete/:id', async (req, res) => {
  try {
    await axios.delete(`${API_URL}/orders/${req.params.id}`);
    res.redirect('/orders');
  } catch (error) {
    res.send('Error deleting order');
  }
});

app.listen(PORT, () => {
  console.log(`Frontend Server is running on http://localhost:${PORT}`);
});
