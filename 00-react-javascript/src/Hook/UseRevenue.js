import { useState, useEffect } from 'react';
import * as OrderAPI from '../util/OrderAPI';
import socket from '../util/socket'

const UseRevenue = (days = 7) => {
    const [todayRevenue, setTodayRevenue] = useState(0);
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchRevenue = async () => {
        setLoading(true);
        try {
            const res = await OrderAPI.getRevenue(days);
            if (res.data.EC === 0) {
                setTodayRevenue(res.data.data.today);
                setChartData(res.data.data.chart);
            }
        } catch (error) {
            console.error('Fetch revenue error:', error);
        }
        
        setLoading(false);
    };

    useEffect(() => {
        fetchRevenue();
    }, [days]);


    useEffect(() => {
        if(!socket.connected) socket.connect();
        socket.emit('join_room', {room: 'staff_room'});
        const onStatusUpdated = ({data}) => {
            if(data?.status === 'paid'){
                fetchRevenue();
            }
        }
        socket.on('order_status_updated', onStatusUpdated);
        return () => {
            socket.off('order_status_updated', onStatusUpdated)
        }
    }, [days])

    return { todayRevenue, chartData, loading, refetch: fetchRevenue };
};

export default UseRevenue;