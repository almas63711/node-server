const express = require('express');
const app = express();

// Page 1: Home
app.get('/', (req, res) => {
    res.send(`
    <h1>Bhai Server chal gaya 🚀</h1>
    <p>Ye mera pehla Node.js server hai</p>
    <a href="/about">About Page</a> |
    <a href="/contact">Contact Page</a>
  `);
});

// Page 2: About
app.get('/about', (req, res) => {
    res.send(`
    <h1>About Me</h1>
    <p>Main hackathon ke liye cloud monitor bana raha hun</p>
    <a href="/">Home jao</a>
  `);
});

// Page 3: Contact
app.get('/contact', (req, res) => {
    res.send(`
    <h1>Contact</h1>
    <p>Email: bhai@hackathon.com</p>
    <a href="/">Home jao</a>
  `);
});

// Agar koi galat link khole to
app.use((req, res) => {
    res.status(404).send("<h1>404 Bhai ye page nahi hai 😅</h1>");
});

app.listen(3000, () => {
    console.log("http://localhost:3000 -naya code v2");
});