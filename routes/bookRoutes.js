const express = require('express');
const router = express.Router();
const { loadBooks, saveBooks } = require('../utils/database');

router.get('/', (req, res) => {
    const books = loadBooks();
    res.status(200).json(books);
});

router.get('/:id', (req, res) => {
    const books = loadBooks();
    const id = parseInt(req.params.id, 10);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ success: false, message: `Book with ID ${id} not found.` });
    }

    res.status(200).json(book);
});

router.post('/', (req, res) => {
    const books = loadBooks();
    const { title, author, year } = req.body;

    if (!title || !author || !year || typeof title !== 'string' || typeof author !== 'string' || isNaN(parseInt(year, 10))) {
        return res.status(400).json({ success: false, message: 'Invalid data. Required fields: title (string), author (string), year (number).' });
    }

    const newId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;

    const newBook = {
        id: newId,
        title,
        author,
        year: parseInt(year, 10),
    };

    books.push(newBook);
    saveBooks(books);

    res.status(201).json({ success: true, book: newBook, message: 'Book created successfully.' });
});

router.put('/:id', (req, res) => {
    const books = loadBooks();
    const id = parseInt(req.params.id, 10);
    const updateIndex = books.findIndex(b => b.id === id);

    if (updateIndex === -1) {
        return res.status(404).json({ success: false, message: `Book with ID ${id} not found for update.` });
    }

    const { title, author, year } = req.body;
    const currentBook = books[updateIndex];

    if (year && isNaN(parseInt(year, 10))) {
        return res.status(400).json({ success: false, message: 'Year must be a valid number.' });
    }

    currentBook.title = title !== undefined ? title : currentBook.title;
    currentBook.author = author !== undefined ? author : currentBook.author;
    currentBook.year = year !== undefined ? parseInt(year, 10) : currentBook.year;

    saveBooks(books);

    res.status(200).json({ success: true, book: currentBook, message: 'Book updated successfully.' });
});

router.delete('/:id', (req, res) => {
    const books = loadBooks();
    const id = parseInt(req.params.id, 10);
    const initialLength = books.length;

    const newBooks = books.filter(b => b.id !== id);

    if (newBooks.length === initialLength) {
        return res.status(404).json({ success: false, message: `Book with ID ${id} not found for deletion.` });
    }

    saveBooks(newBooks);
    res.status(200).json({ success: true, message: `Book with ID ${id} deleted successfully.` });
});

module.exports = router;