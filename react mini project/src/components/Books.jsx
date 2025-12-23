import React, { useState, useEffect } from "react";
import BookList from "./BookList";
import BookCard from "./BookCard";

function Books() {
    const [books, setBooks] = useState([]);
    const [selectedBook, setSelectedBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBooks = async () => {
        try {
            const res = await fetch("https://openlibrary.org/subjects/science_fiction.json?limit=20");
            const data = await res.json();
            setBooks(data.works);
            setLoading(false);
        } catch (error) {
            setError("Failed to fetch books.");
            setLoading(false);
            console.log(error)
        }
        };
        fetchBooks();
    }, []);

    if (loading) return <p>Loading books...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="container">
        <BookList books={books} onSelect={setSelectedBook} />
        <BookCard book={selectedBook} />
        </div>
    );
}

export default Books;
