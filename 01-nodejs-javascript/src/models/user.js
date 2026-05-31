const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullname: String,
    email: {
        type: String,
        unique: true
    },
    username: {
        type: String,
        unique: true
    },
    password: String,
    role: {
        type: String,
        enum: ["admin", "staff", "customer"],
        default: "customer"
    },
    status: {
        type: String,
        enum: ['active', 'pending', 'rejected'],
        default: 'active'
    }
}, {timestamps: true});

const User = mongoose.model('users', userSchema);

module.exports = User;
