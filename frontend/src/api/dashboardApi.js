import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001/api/dashboard",
});

export const getKPIs = async () => {
  const response = await API.get("/kpis");
  return response.data;
};

export const getGeografia = async () => {
  const response = await API.get("/geografia");
  return response.data;
};

export const getTopProductos = async () => {
  const response = await API.get("/productos");
  return response.data;
};

export const getCategorias = async () => {
  const response = await API.get("/categorias");
  return response.data;
};

export const getTendencias = async () => {
  const response = await API.get("/tendencias");
  return response.data;
};

export const getVendedores = async () => {
  const response = await API.get("/vendedores");
  return response.data;
};

export const getClientes = async () => {
  const response = await API.get("/clientes");
  return response.data;
};