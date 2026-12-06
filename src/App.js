import './App.css';
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import booksData from "./data/books.json";
import Layout from "./components/layout";
import HomePage from "./pages/homepage";
import AddBookPage from "./pages/addbookpage";
import BookDetailPage from "./pages/bookdetailpage";
import EditBookPage from "./pages/editbookpage";
import NotFoundPage from "./pages/notfoundpage";

function App() {
  const [books, setBooks] = useState(booksData);

  function addBook(data) {
    const newBook = {
      id: Date.now(),
      ...data
    };

    setBooks([...books, newBook]);
  }

  function updateBook(id, data) {
    const updatedBooks = books.map((book) =>
      book.id === id ? { ...book, ...data } : book
    );

    setBooks(updatedBooks);
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Layout />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<HomePage books={books} />}
            />

            <Route
              path="/books/new"
              element={<AddBookPage addBook={addBook} />}
            />

            <Route
              path="/books/:id"
              element={<BookDetailPage books={books} />}
            />

            <Route
              path="/books/:id/edit"
              element={
                <EditBookPage
                  books={books}
                  updateBook={updateBook}
                />
              }
            />

            <Route
              path="*"
              element={<NotFoundPage />}
            />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 Ma Bibliothèque - Tous droits réservés</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
