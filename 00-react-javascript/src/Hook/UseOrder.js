import { useState, useEffect } from "react";
import * as OrderAPI from '../util/OrderAPI'
import socket from '../util/socket'

const UseOrder  = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const fetchMyOrders = async () => {
        setLoading(true);
        const res = await OrderAPI.getMyOrders();
        if(res.data.EC === 0 ) setOrders(res.data.data);
        setLoading(false);
    }
    const placeOrder = async ({items, note}) => {
        const res = await OrderAPI.createOrder({items, note});
        if(res.data.EC === 0){
            setOrders((prev) => [res.data.data, ...prev]);
        }
        return res.data
    }
    const cancelOrder = async (orderId) => {
        const res = await OrderAPI.cancelOrder(orderId);
        if(res.data.EC === 0){
            setOrders(prev => prev.filter(o => o._id !== orderId))
        }
        return res.data;
    }

    useEffect(() => {
        fetchMyOrders();
        const userId = JSON.parse(atob(localStorage.getItem('access_token').split('.')[1])).id;
        if(!socket.connected) socket.connect();
        socket.on('connect', () => {
            socket.emit('join_room', {userId});
        });
        const onStatusUpdated = ({data}) => {
            setOrders(prev => prev.map(o => o._id === data._id ? {...o, status: data.status, paymentMethod: data.paymentMethod} : o));
        }
        socket.on('order_status_updated', onStatusUpdated);
        return () => {
            socket.off('order_status_updated', onStatusUpdated);
            socket.disconnect();
        }
    },[]);
    return {orders, loading, placeOrder, cancelOrder};
}

export default UseOrder;