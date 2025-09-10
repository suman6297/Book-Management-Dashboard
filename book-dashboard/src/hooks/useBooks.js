import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBooks, addBook, updateBook, deleteBook } from "../api/ booksApi";

export const useBooks = () => {
  const queryClient = useQueryClient();


  const booksQuery = useQuery({
    queryKey: ["books"],
    queryFn: getBooks,
  });

  const addBookMutation = useMutation({
    mutationFn: addBook,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["books"] }),
  });

  const updateBookMutation = useMutation({
    mutationFn: ({ id, data }) => updateBook(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["books"] }),
  });

  const deleteBookMutation = useMutation({
    mutationFn: deleteBook,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["books"] }),
  });

  return { booksQuery, addBookMutation, updateBookMutation, deleteBookMutation };
};
