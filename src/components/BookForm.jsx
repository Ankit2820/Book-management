import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  author: yup.string().required("Author is required"),
  genre: yup.string().required("Genre is required"),
  year: yup.number().typeError("Enter a valid year").required("Year is required"),
  status: yup.string().oneOf(["Available", "Issued"]).required(),
});

export default function BookForm({ open, onClose, onSubmit, editing }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { title: "", author: "", genre: "", year: "", status: "Available" },
  });

  useEffect(() => {
    reset(editing || { title: "", author: "", genre: "", year: "", status: "Available" });
  }, [editing, reset]);

  const handleFormSubmit = (data) => {
    onSubmit(data);
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-lg font-semibold mb-4">{editing ? "Edit Book" : "Add Book"}</h2>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-3">
          <input {...register("title")} placeholder="Title" className="w-full border p-2 rounded" />
          {errors.title && <p className="text-red-500">{errors.title.message}</p>}

          <input {...register("author")} placeholder="Author" className="w-full border p-2 rounded" />
          {errors.author && <p className="text-red-500">{errors.author.message}</p>}

          <input {...register("genre")} placeholder="Genre" className="w-full border p-2 rounded" />
          {errors.genre && <p className="text-red-500">{errors.genre.message}</p>}

          <input {...register("year")} placeholder="Year" className="w-full border p-2 rounded" />
          {errors.year && <p className="text-red-500">{errors.year.message}</p>}

          <select {...register("status")} className="w-full border p-2 rounded">
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>

          <div className="flex gap-3 mt-4">
            <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
              {editing ? "Update" : "Add"}
            </button>
            <button type="button" onClick={onClose} className="bg-gray-300 px-3 py-1 rounded">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
