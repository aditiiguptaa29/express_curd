const express = require('express');
const bookRoutes = require('./routes/bookRoutes');
const filterRoutes = require('./routes/filterRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send("Welcome to the Book Management API! Try GET /books.");
});

app.use('/books', filterRoutes);
app.use('/books', bookRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Book Management API running at http://localhost:${PORT}`);
    console.log('Available Endpoints:');
    console.log(' - CRUD: GET/POST /books, GET/PUT/DELETE /books/:id');
    console.log(' - Filters: /books/author/:name, /books/year/:year, /books/search/:keyword');
    console.log(' - Combined Filter: /books/author/:name/year/:year');
});

module.exports = app;
