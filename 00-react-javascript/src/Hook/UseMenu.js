import { useState, useCallback, useEffect } from "react";
import * as menuService from "../util/MenuAPI";
import socket from "../util/socket";

export const useMenu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMenu = useCallback(async () => {
    setLoading(true);
    try {
      const res = await menuService.getMenus();
      if (res.data.EC === 0) setItems(res.data.data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect (() => {
    socket.connect();

    const onUpdated = () => {
      fetchMenu();
    }

    const onCreated = () => {
      fetchMenu();
    }

    const onDeleted = ({_id}) => {
      setItems((prev) =>
        prev.filter((item) => item._id !== _id)
      )
    }

    const onToggle = ({_id, isAvailable, name}) => {
      setItems((prev) => prev.map((item) => 
        item._id === _id ? {...item, isAvailable, name} : item
      ))
    }

    socket.on('menu_updated', onUpdated)
    socket.on('menu_created', onCreated)
    socket.on('menu_deleted', onDeleted)
    socket.on('menu_toggle', onToggle)

    return () => {
    socket.off('menu_updated', onUpdated)
    socket.off('menu_created', onCreated)
    socket.off('menu_deleted', onDeleted)
    socket.off('menu_toggle', onToggle)
    socket.disconnect();
    }
  }, [fetchMenu])

  const createMenu = async (formData) => {
    const res = await menuService.createMenu(formData);
    if (res.data.EC !== 0) throw new Error(res.data.EM);
  };

  const updateMenu = async (id, formData) => {
    const res = await menuService.updateMenu(id, formData);
    if (res.data.EC !== 0) throw new Error(res.data.EM);
  };

  const deleteMenu = async (id) => {
    const res = await menuService.deleteMenu(id);
    if (res.data.EC !== 0) throw new Error(res.data.EM);
  };

  const toggleMenu = async (id) => {
    const res = await menuService.toggleMenu(id);
    if (res.data.EC !== 0) throw new Error(res.data.EM);
  };

  return { items, loading, fetchMenu, createMenu, updateMenu, deleteMenu, toggleMenu };
};