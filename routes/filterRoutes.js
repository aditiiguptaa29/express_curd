const express = require('express');
const router = express.Router();
const { loadBooks } = require('../utils/database');
const { filterBooks } = require('../utils/bookFilters');

router.get('/author/:authorName/year/:year', (req, res) => {
    const { authorName, year } = req.params;
    const books = loadBooks();
    const filteredBooks = filterBooks(books, authorName, year, null);

    if (filteredBooks.length === 0) {
        return res.status(404).json({
            success: false,
            message: `No books found for author '${authorName}' published in ${year}`
        });
    }

    res.status(200).json(filteredBooks);
});

router.get('/author/:authorName', (req, res) => {
    const { authorName } = req.params;
    const books = loadBooks();
    const filteredBooks = filterBooks(books, authorName, null, null);

    if (filteredBooks.length === 0) {
        return res.status(404).json({
            success: false,
            message: `No books found for this author: ${authorName}`
        });
    }

    res.status(200).json(filteredBooks);
});

router.get('/year/:year', (req, res) => {
    const { year } = req.params;
    const books = loadBooks();
    const filteredBooks = filterBooks(books, null, year, null);

    if (filteredBooks.length === 0) {
        return res.status(404).json({
            success: false,
            message: `No books found published in year: ${year}`
        });
    }

    res.status(200).json(filteredBooks);
});

router.get('/search/:keyword', (req, res) => {
    const { keyword } = req.params;
    const books = loadBooks();
    const filteredBooks = filterBooks(books, null, null, keyword);

    if (filteredBooks.length === 0) {
        return res.status(404).json({
            success: false,
            message: `No books found matching keyword: ${keyword}`
        });
    }

    res.status(200).json(filteredBooks);
});

module.exports = router;