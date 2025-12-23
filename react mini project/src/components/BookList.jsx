import React from "react";

function BookList({ books, onSelect }) {
    return (
        <div className="book-list">
        <h2>Books</h2>
        {books.map((book) => (
            <div
            key={book.key}
            className="book-item"
            onClick={() => onSelect(book)}
            >
            {book.title}
            </div>
        ))}
        </div>
    );
}

export default BookList;
