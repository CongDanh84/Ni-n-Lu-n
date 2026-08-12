const mongoose = require('mongoose')

const orderItemSchema = new mongoose.Schema({
    menuItem: {type: mongoose.Schema.Types.ObjectId, ref: 'menuItems', require: true},
    name: {type: String, require: true},
    price: {type: Number, require: true},
    quantity: {type: Number, require: true, min: 1},
}, {_id: false});

const orderSchema = new mongoose.Schema({
    customer: {type: mongoose.Schema.Types.ObjectId, ref: 'users', require: true},
    items: {type: [orderItemSchema], require: true},
    note: {type: String, default:''},
    status: {type: String, enum: ['pending', 'making', 'done', 'paid'], default: 'pending'},
    totalPrice: {type: Number, require: true},
    paymentMethod: {type: String, enum: ['qr', 'cash', null], default: null}
},{ timestamps: true});

const Order = mongoose.model('Order', orderSchema)
module.exports = Order