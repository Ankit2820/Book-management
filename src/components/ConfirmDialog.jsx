import React from "react";

export default function ConfirmDialog({ open, onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-md">
        <p>Are you sure you want to delete this book?</p>
        <div className="flex gap-3 mt-4">
          <button onClick={onConfirm} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
          <button onClick={onCancel} className="bg-gray-300 px-3 py-1 rounded">Cancel</button>
        </div>
      </div>
    </div>
  );
}
