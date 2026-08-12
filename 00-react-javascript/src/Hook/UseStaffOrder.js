import { useState, useEffect } from 'react';
import * as OrderAPI from '../util/OrderAPI';
import socket from '../util/socket';

const UseStaffOrder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newOrderAlert, setNewOrderAlert] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    const res = await OrderAPI.getAllOrder(''); // luôn lấy tất cả
    if (res.data.EC === 0) setOrders(res.data.data);
    setLoading(false);
  };

  const moveNext = async (orderId, currentStatus, paymentMethod = null) => {
    const res = await OrderAPI.nextStatus(orderId, currentStatus, paymentMethod);
    return res.data;
  };

  useEffect(() => {
    fetchOrders();

    if (!socket.connected) socket.connect();

    socket.on('connect', () => {
      socket.emit('join_room', { room: 'staff_room' });
    });

    const onNewOrder = ({ data }) => {
      setOrders(prev => [data, ...prev]);
      setNewOrderAlert(true);
      setTimeout(() => setNewOrderAlert(false), 4000);
    };

    const onStatusUpdated = ({ data }) => {
      if (!data?._id) return;
      setOrders(prev => prev.map(o =>
        o._id === data._id ? { ...o, status: data.status } : o
      ));
    };

    const onCancelled = ({ data }) => {
      setOrders(prev => prev.filter(o => o._id !== data._id));
    };

    socket.on('new_order', onNewOrder);
    socket.on('order_status_updated', onStatusUpdated);
    socket.on('order_cancelled', onCancelled);

    return () => {
      socket.off('new_order', onNewOrder);
      socket.off('order_status_updated', onStatusUpdated);
      socket.off('order_cancelled', onCancelled);
      // socket.disconnect();
    };
  }, []);

  return { orders, loading, newOrderAlert, moveNext }; // bỏ fetchOrders
};

export default UseStaffOrder;