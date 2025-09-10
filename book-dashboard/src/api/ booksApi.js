import axios from "axios";

const API = axios.create({
  baseURL: "https://68c03be50b196b9ce1c3b9b8.mockapi.io/",
});

// Books API
export const getBooks = () => API.get("/books");
export const addBook = (data) => API.post("/books", data);
export const updateBook = (id, data) => {
  return API.put(`/books/${id}`, data);
};

export const deleteBook = (id) => API.delete(`/books/${id}`);
