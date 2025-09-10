import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useBooks } from "../hooks/useBooks";
import { toast } from "react-toastify";

export default function BookForm({ selectedBook, setIsOpen }) {
  const { addBookMutation, updateBookMutation } = useBooks();
  const { register, handleSubmit, reset } = useForm({
    defaultValues: selectedBook || {
      title: "",
      author: "",
      genre: "",
      year: "",
      status: "Available",
    },
  });

  useEffect(() => {
    reset(
      selectedBook || {
        title: "",
        author: "",
        genre: "",
        year: "",
        status: "Available",
      }
    );
  }, [selectedBook, reset]);

  const onSubmit = async (data) => {
    console.log("Selected Book:", selectedBook);
    console.log("Data to update:", data);
    try {
      if (selectedBook) {
        await updateBookMutation.mutateAsync({ id: selectedBook.id, data });
        toast.success("Book updated successfully!");
      } else {
        await addBookMutation.mutateAsync(data);
        toast.success("Book added successfully!");
      }
      setIsOpen(false);
    } catch {
      toast.error("Operation failed!");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
      <form
        className="bg-white p-6 rounded-lg w-full max-w-md"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-2xl font-bold mb-4">
          {selectedBook ? "Edit Book" : "Add Book"}
        </h2>

        <input
          {...register("title", { required: true })}
          placeholder="Title"
          className="border p-2 rounded w-full mb-2"
        />
        <input
          {...register("author", { required: true })}
          placeholder="Author"
          className="border p-2 rounded w-full mb-2"
        />
        <select
          {...register("genre", { required: true })}
          className="border p-2 rounded w-full mb-2"
        >
          <option value="">Select Genre</option>
          <option value="Classic">Classic</option>
          <option value="Dystopian">Dystopian</option>
          <option value="Science Fiction">Science Fiction</option>
          <option value="Fantasy">Fantasy</option>
        </select>

        <input
          {...register("year", { required: true })}
          type="number"
          placeholder="Published Year"
          className="border p-2 rounded w-full mb-2"
        />
        <select
          {...register("status")}
          className="border p-2 rounded w-full mb-4"
        >
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
        </select>

        <div className="flex justify-end space-x-2">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 rounded bg-gray-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-500 text-white"
          >
            {selectedBook ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
