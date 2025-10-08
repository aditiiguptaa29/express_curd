const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '..', 'db.json');

function loadBooks() {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        const json = JSON.parse(data);
        return Array.isArray(json.books) ? json.books : [];
    } catch (error) {
        console.error("Error loading database file. Initializing with empty array.", error.message);
        return [];
    }
}

function saveBooks(books) {
    try {
        const data = JSON.stringify({ books }, null, 2);
        fs.writeFileSync(DB_FILE, data, 'utf8');
    } catch (error) {
        console.error("Error saving database file:", error.message);
    }
}

module.exports = {
    loadBooks,
    saveBooks
};