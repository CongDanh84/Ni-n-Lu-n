const mongoose = require('mongoose')

const menuItemsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        default: ""
    },
    image: {
        type: String,
        default: ""
    },
    category: {
        type: String,
        enum: ['coffee', 'tea', 'cake', 'juice', 'other'],
        default: 'other'
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
})

const menuItems = mongoose.model('menuItems', menuItemsSchema)
module.exports = menuItems;