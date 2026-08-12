import axios from "../util/axios.customize";

export const getMenus = () =>
  axios.get("/v1/api/menu");

export const createMenu = (data) =>
  axios.post("/v1/api/menu", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateMenu = (id, data) =>
  axios.patch(`/v1/api/menu/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteMenu = (id) =>
  axios.delete(`/v1/api/menu/${id}`);

export const toggleMenu = (id) =>
  axios.patch(`/v1/api/menu/${id}/toggle`);