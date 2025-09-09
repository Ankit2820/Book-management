import useSWR, { mutate } from "swr";
import { getBooks, addBook, updateBook, deleteBook } from "../api/booksApi";

export function useBooks() {
  const { data, error, isLoading } = useSWR("books", getBooks);

  const add = async (book) => {
    await addBook(book);
    mutate("books"); // refresh list
  };

  const update = async (id, book) => {
    await updateBook(id, book);
    mutate("books");
  };

  const remove = async (id) => {
    await deleteBook(id);
    mutate("books");
  };

  return {
    books: data || [],
    isLoading,
    isError: error,
    add,
    update,
    remove,
  };
}
