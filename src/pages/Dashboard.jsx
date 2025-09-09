import React, { useState } from "react";
import { useBooks } from "../hooks/useBooks";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";
import ConfirmDialog from "../components/ConfirmDialog";
import LoadingSkeleton from "../components/LoadingSkeleton";

export default function Dashboard() {
  const { books, isLoading, isError, add, update, remove } = useBooks();
  const [isFormOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  if (isLoading) return <LoadingSkeleton />;
  if (isError) return <p className="text-red-500">Error loading books</p>;

  const handleAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleEdit = (book) => {
    setEditing(book);
    setFormOpen(true);
  };

  const handleDelete = (book) => {
    setConfirmDelete(book);
  };

  const confirmDeleteHandler = () => {
    remove(confirmDelete._id);
    setConfirmDelete(null);
  };

  const handleSubmit = (book) => {
    if (editing) {
      update(editing.id, book);
    } else {
      add(book);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📚 Book Dashboard</h1>
      <button onClick={handleAdd} className="bg-green-500 text-white px-3 py-2 rounded">+ Add Book</button>

      <BookTable books={books} onEdit={handleEdit} onDelete={handleDelete} />

      <BookForm open={isFormOpen} onClose={() => setFormOpen(false)} onSubmit={handleSubmit} editing={editing} />

      <ConfirmDialog open={!!confirmDelete} onConfirm={confirmDeleteHandler} onCancel={() => setConfirmDelete(null)} />
    </div>
  );
}
