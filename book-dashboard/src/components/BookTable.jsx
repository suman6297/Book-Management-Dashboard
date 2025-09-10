import React, { useState } from "react";
import { useBooks } from "../hooks/useBooks";
import DeleteConfirm from "./DeleteConfirm";
import { toast } from "react-toastify";

export default function BookTable({ setSelectedBook, setIsOpen }) {
  const { booksQuery, deleteBookMutation } = useBooks();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [booksPerPage] = useState(10);
  const [deleteId, setDeleteId] = useState(null);

  if (booksQuery.isLoading) return <p>Loading...</p>;
  if (booksQuery.isError) return <p>Error loading books</p>;

  const books = booksQuery.data.data;

  const filteredBooks = books.filter(
    (book) =>
      (book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())) &&
      (statusFilter ? book.status === statusFilter : true) &&
      (genreFilter ? book.genre === genreFilter : true)
  );

  const indexOfLast = currentPage * booksPerPage;
  const indexOfFirst = indexOfLast - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

  const handleDelete = async (id) => {
    try {
      await deleteBookMutation.mutateAsync(id);
      toast.success("Book deleted successfully!");
      setDeleteId(null);
    } catch {
      toast.error("Delete failed!");
    }
  };

  return (
    <div className="bg-slate-300 p-4 rounded-lg shadow-md">
      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row justify-between mb-4 gap-2">
        <input
          type="text"
          placeholder="Search by title or author"
          className="border p-2 rounded-lg w-full sm:w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded w-full sm:w-1/5"
        >
          <option value="">All Status</option>
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
        </select>
        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
          className="border p-2 rounded w-full sm:w-1/5"
        >
          <option value="">All Genres</option>
          <option value="Classic">Classic</option>
          <option value="Dystopian">Dystopian</option>
          <option value="Science Fiction">Science Fiction</option>
          <option value="Fantasy">Fantasy</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 table-auto ">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-3 py-2 text-left">Title</th>
              <th className="border px-3 py-2 text-left">Author</th>
              <th className="border px-3 py-2 text-left md:table-cell">
                Genre
              </th>
              <th className="border px-3 py-2 text-left  lg:table-cell">
                Year
              </th>
              <th className="border px-3 py-2 text-left">Status</th>
              <th className="border px-3 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentBooks.map((book) => (
              <tr key={book.id} className="hover:bg-blue-300 bg-white">
                <td className="border px-3 py-2">{book.title}</td>
                <td className="border px-3 py-2">{book.author}</td>
                <td className="border px-3 py-2 md:table-cell">{book.genre}</td>
                <td className="border px-3 py-2  lg:table-cell">{book.year}</td>
                <td
                  className={`border px-3 py-2 font-semibold ${
                    book.status === "Available"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {book.status}
                </td>
                <td className="border px-3 py-2 flex gap-2">
                  <button
                    className="bg-yellow-400 px-2 py-1 rounded-md text-white flex-1"
                    onClick={() => {
                      setSelectedBook(book);
                      setIsOpen(true);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 px-2 py-1 rounded-md text-white flex-1"
                    onClick={() => setDeleteId(book.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap justify-center mt-4 gap-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={`px-3 py-1 rounded ${
              currentPage === i + 1 ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {deleteId && (
        <DeleteConfirm
          onCancel={() => setDeleteId(null)}
          onConfirm={() => handleDelete(deleteId)}
        />
      )}
    </div>
  );
}
