function filterBooks(books, authorName, year, keyword) {
    let filtered = [...books];

    if (authorName) {
        const lowerAuthorName = authorName.toLowerCase();
        filtered = filtered.filter(book => book.author.toLowerCase() === lowerAuthorName);
    }

    if (year) {
        const numericYear = parseInt(year, 10);
        if (!isNaN(numericYear)) {
            filtered = filtered.filter(book => book.year === numericYear);
        }
    }

    if (keyword) {
        const lowerKeyword = keyword.toLowerCase();
        filtered = filtered.filter(book =>
            book.title.toLowerCase().includes(lowerKeyword) ||
            book.author.toLowerCase().includes(lowerKeyword)
        );
    }

    return filtered;
}

module.exports = {
    filterBooks
};