import axios from "axios";

const api = import.meta.env.VITE_PRODUCT_API;
export const Productapi = axios.create({
  baseURL: api,
});
