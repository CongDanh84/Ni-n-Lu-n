const express = require('express');
const {createUser, handleLogin, handleStatus, handleGetUsers, handleApproveUser, handleRejectUser} = require('../controllers/userController.js')
const {verifyToken, verifyAdmin} = require("../middleware/auth.js")

const routerAPI = express.Router();

// const { getUsersAPI, postCreateUserAPI,
//     putUpdateUserAPI, deleteUserAPI

// } = require('../controllers/apiController')


// routerAPI.get('/users', getUsersAPI);
// routerAPI.post('/users', postCreateUserAPI);
// routerAPI.put('/users', putUpdateUserAPI);
// routerAPI.delete('/users', deleteUserAPI);

routerAPI.get('/',(req, res)=>{
    return res.status(200).json("Hello world v1");
})

routerAPI.post('/register',createUser)

routerAPI.post('/login',handleLogin)

routerAPI.get('/auth/status',verifyToken,handleStatus)

routerAPI.get('/admin/users', verifyToken, verifyAdmin, handleGetUsers)

routerAPI.patch('/admin/users/:id/approve', verifyToken,verifyAdmin, handleApproveUser)

routerAPI.patch('/admin/users/:id/reject', verifyToken, verifyAdmin, handleRejectUser)



module.exports = routerAPI; //export default