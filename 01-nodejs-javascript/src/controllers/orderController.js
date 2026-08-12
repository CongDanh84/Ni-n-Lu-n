const {getIO} = require('../socket')

const {createOrderService, getOrderByCustomerService, getAllOrdersService, getOrderByIdService, updateOrderStatusService, cancelOrderService, getRevenueService} = require('../services/orderService')

const createOrder = async (req, res) => {
    try {
        const {items, note} = req.body;
        const customerId = req.user.id;
        const result = await createOrderService({customerId, items, note})
        if(result.EC === 0) {
            getIO().to('staff_room').emit('new_order', {data: result.data})
        }
        return res.json(result);
    } catch (error) {
        return res.status(500).json({EC: -1, EM: error.message});
    }
}

const getMyOrders = async (req, res) => {
    try {
        const result = await getOrderByCustomerService(req.user.id);
        return res.json(result)
    } catch (error) {
        return res.status(500).json({EC: -1, EM: error.message});
    }
}

const getAllOrders = async (req, res) => {
    try {
        const {status} = req.query;
        const result = await getAllOrdersService(status);
        return res.json(result)
    } catch (error) {
        return res.status(500).json({EC: -1, EM: error.message});
    }
}

const nextStatus = async (req, res) => {
    try {
        const {id} = req.params;
        const {currentStatus, paymentMethod} = req.body;
        const result = await updateOrderStatusService(id, currentStatus, paymentMethod)
        if(result.EC === 0){
            const order = result.data
            getIO().to(`user_${order.customer._id}`).emit('order_status_updated', {data: order});

            getIO().to('staff_room').emit('order_status_updated',{data: order})
        }
        return res.json(result);
    } catch (error) {
        return res.status(500).json({EC: -1, EM: error.message});
    }
}

const cancelOrder = async (req, res) => {
    try {
        const result = await cancelOrderService(req.params.id, req.user.id);
        if(result.EC === 0){
            getIO().to('staff_room').emit('order_cancelled', {
                data: {_id : req.params.id}
            })
        }
        return res.json(result);
    } catch (error) {
        return res.status(500).json({EC: -1, EM: error.message});
    }
}

const getRevenue = async (req, res) => {
    try {
        const days = parseInt(req.query.days) || 7;
        const result = await getRevenueService(days);
        return res.json(result);
    } catch (error) {
        return res.status(500).json({ EC: -1, EM: error.message })
    }
}

module.exports = {createOrder, getMyOrders, getAllOrders, nextStatus, cancelOrder, getRevenue}