const express = require('express');
const {verifyToken, verifyRole} = require("../middleware/auth.js")
const {createOrder, getMyOrders, getAllOrders, nextStatus, cancelOrder, getRevenue} = require('../controllers/orderController.js')
const router = express.Router();

router.post('/',           verifyToken, verifyRole(['customer']), createOrder);
router.get('/my',          verifyToken, verifyRole(['customer']), getMyOrders);
router.get('/',            verifyToken, verifyRole(['staff', 'admin']), getAllOrders);
router.patch('/:id/next',  verifyToken, verifyRole(['staff', 'admin']), nextStatus);
router.get('/revenue', verifyToken, verifyRole(['admin']), getRevenue)
router.delete('/:id',      verifyToken, verifyRole(['customer']), cancelOrder);

module.exports = router;