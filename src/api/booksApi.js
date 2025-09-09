import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
 // mock API (json-server)
console.log("API URL:", API_URL);
export const getBooks = async () => (await axios.get(API_URL)).data;
export const addBook = async (book) => (await axios.post(API_URL, book)).data;
export const updateBook = async (id, book) => (await axios.put(`${API_URL}/${id}`, book)).data;
export const deleteBook = async (id) => (await axios.delete(`${API_URL}/${id}`)).data;
