import React, { useState } from "react";
import BookTable from "../components/BookTable";
import BookForm from "../components/BookForm";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Dashboard() {
  const [selectedBook, setSelectedBook] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6">
      <h1 className="text-xl text-center lg:text-3xl font-bold mb-6 text-black">📚 Book Management Dashboard</h1>
      <button
        className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-blue-500 mb-4"
        onClick={() => { setSelectedBook(null); setIsOpen(true); }}
      >
        + Add Book
      </button>

      <BookTable setSelectedBook={setSelectedBook} setIsOpen={setIsOpen} />

      {isOpen && (
        <BookForm
          selectedBook={selectedBook}
          setIsOpen={setIsOpen}
        />
      )}

      <ToastContainer position="top-right" />
    </div>
  );
}
