const Order = require('../models/order')
// require('../models/user')


const EC = {OK: 0, NOT_FOUND: 1, FORBIDDEN: 2, INVALID_STATUS: 3}

const createOrderService = async ({customerId, items, note}) => {
    const totalPrice = items.reduce((sum, i) => sum + i.quantity*i.price, 0);
    const order = await Order.create({customer:customerId, items, note, totalPrice})
    return {EC: EC.OK, data: order}
}

const getOrderByCustomerService = async (customerId) => {
    const orders = await Order.find({customer: customerId}).sort({createdAt: -1});
    return {EC: EC.OK, data: orders}
}

const getAllOrdersService = async (status) => {
    const startOfDay = new Date();
    startOfDay.setHours(0,0,0,0);
    const filter = {createdAt: {$gte:startOfDay}};
    if(status) filter.status = status;
    const orders = await Order.find(filter).populate('customer', 'fullname username').sort({createdAt: -1});
    return {EC: EC.OK, data: orders}
}

const getOrderByIdService = async (orderId) => {
    const order = await Order.findById(orderId).populate('customer', "fullname username");
    if(!order) return {EC: EC.NOT_FOUND, data:null}
    return {EC: EC.OK, data: order};
}

const NEXT_STATUS = {pending: 'making', making: 'done', done: 'paid'};

const updateOrderStatusService = async (orderId, currentStatus, paymentMethod) => {
    const next = NEXT_STATUS[currentStatus];
    if(!next) return {EC: EC.INVALID_STATUS, data: null}

    const update = {status: next}
    if(next === 'paid' && paymentMethod){
        update.paymentMethod = paymentMethod
    }

    const order = await Order.findByIdAndUpdate(
        orderId,
        update,
        {new: true}
    ).populate('customer', 'fullname username');

    if(!order) return {EC: EC.NOT_FOUND, data: null}
    return {EC: EC.OK, data: order};
}

const cancelOrderService = async (orderId, customerId) => {
    const order = await Order.findById(orderId);
    if(!order) return {EC: EC.NOT_FOUND, data: null}
    if(customerId !== order.customer.toString()) return {EC: EC.FORBIDDEN, data: null}
    if(order.status !== 'pending') return {EC: EC.INVALID_STATUS, data:null}
    await order.deleteOne();
    return {EC: EC.OK, data: {_id: orderId}}
}

const getVNDateString = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
};

const getRevenueService = async (days) => {
    const todayStr = getVNDateString(new Date());

    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    startDate.setDate(startDate.getDate() - (days - 1));

    const revenue = await Order.aggregate([
        {
            $match: {
                status: 'paid',
                createdAt: { $gte: startDate }
            }
        },
        {
            $group: {
                _id: {
                    $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } // bỏ timezone, dùng local server luôn
                },
                total: { $sum: '$totalPrice' },
                count: { $sum: 1 }
            }
        },
        { $sort: { '_id': 1 } }
    ]);

    const revenueMap = {};
    revenue.forEach(r => { revenueMap[r._id] = { total: r.total, count: r.count }; });

    const formatted = [];
    for (let i = 0; i < days; i++) {
        const d = new Date(startDate);
        d.setDate(d.getDate() + i);
        const dateStr = getVNDateString(d);
        formatted.push({
            date: dateStr,
            total: revenueMap[dateStr]?.total || 0,
            count: revenueMap[dateStr]?.count || 0
        });
    }

    const todayTotal = formatted.find(f => f.date === todayStr)?.total || 0;

    return {
        EC: 0,
        data: { today: todayTotal, chart: formatted }
    };
};

module.exports = {
    createOrderService, getOrderByCustomerService, getAllOrdersService, getOrderByIdService, updateOrderStatusService, cancelOrderService, getRevenueService
}