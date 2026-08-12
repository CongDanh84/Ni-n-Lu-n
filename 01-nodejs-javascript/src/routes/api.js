const express = require('express');
const {createUser, handleLogin, handleStatus, handleGetUsers, handleApproveUser, handleRejectUser} = require('../controllers/userController.js')
const {createBeverage, handleMenu, handleBeverage, updateBeverage, toggleDrinkAvailability, deleteBeverage} = require('../controllers/menuController.js')
const {verifyToken, verifyRole} = require("../middleware/auth.js")
const upload = require('../middleware/upload.js')

const routerAPI = express.Router();

routerAPI.get('/',(req, res)=>{
    return res.status(200).json("Hello world v1");
})

// API USER
routerAPI.post('/register',createUser)

routerAPI.post('/login',handleLogin)

routerAPI.get('/auth/status',verifyToken,handleStatus)

routerAPI.get('/admin/users', verifyToken, verifyRole(['admin']), handleGetUsers)

routerAPI.patch('/admin/users/:id/approve', verifyToken, verifyRole(['admin']), handleApproveUser)

routerAPI.patch('/admin/users/:id/reject', verifyToken, verifyRole(['admin']), handleRejectUser)

// API MENU

// Lấy menu
routerAPI.get('/menu', handleMenu)
// Tạo món
routerAPI.post('/menu', verifyToken, verifyRole(['admin']), upload.single('image'), createBeverage)
// Tìm món
routerAPI.get('/menu/:id', handleBeverage)
// Update món
routerAPI.patch('/menu/:id', verifyToken, verifyRole(['admin','staff']), upload.single('image'), updateBeverage)
// Khi hết món hoặc có lại món đó thì ẩn hoặc hiện
routerAPI.patch('/menu/:id/toggle', verifyToken, verifyRole(['admin', 'staff']), toggleDrinkAvailability)
// Xoá món
routerAPI.delete('/menu/:id', verifyToken, verifyRole(['admin']), deleteBeverage)





module.exports = routerAPI; //export default