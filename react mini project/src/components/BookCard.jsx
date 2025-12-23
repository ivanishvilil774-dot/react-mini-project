import React from "react";

function BookCard({ book }) {
  if (!book) return <div className="book-card">Select a book to see details</div>;

  return (
    <div className="book-card">
      <h2>{book.title}</h2>
      <p><strong>Authors:</strong> {book.authors.map(a => a.name).join(", ")}</p>
      <p><strong>First Published:</strong> {book.first_publish_year}</p>
    </div>
  );
}

export default BookCard;
