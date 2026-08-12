import { useState } from 'react';
import UseRevenue from '../../Hook/UseRevenue';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import './RevenuePage.css';

const RevenuePage = () => {
    const [days, setDays] = useState(7);
    const { todayRevenue, chartData, loading } = UseRevenue(days);

    return (
        <div className="revenue-page">
            <h2>Doanh thu</h2>

            <div className="revenue-summary">
                <div className="revenue-card">
                    <span className="label">Doanh thu hôm nay</span>
                    <span className="value">{todayRevenue.toLocaleString()}đ</span>
                </div>
            </div>

            <div className="revenue-filter">
                <button className={days === 7 ? 'active' : ''} onClick={() => setDays(7)}>7 ngày</button>
                <button className={days === 30 ? 'active' : ''} onClick={() => setDays(30)}>30 ngày</button>
            </div>

            {loading ? (
                <div className="loading">Đang tải...</div>
            ) : (
                <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#D4956A" />
                        <XAxis dataKey="date" stroke="#6B3A2A" />
                        <YAxis stroke="#6B3A2A" />
                        <Tooltip
                            formatter={(value) => `${value.toLocaleString()}đ`}
                            contentStyle={{ background: '#FDF6EE', border: '1px solid #D4956A' }}
                        />
                        <Line
                            type="monotone"
                            dataKey="total"
                            stroke="#E8834A"
                            strokeWidth={2}
                            dot={{ fill: '#6B3A2A' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            )}
        </div>
    );
};

export default RevenuePage;