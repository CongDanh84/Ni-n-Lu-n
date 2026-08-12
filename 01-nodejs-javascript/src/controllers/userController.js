
const {userService, loginService, statusService,getUsersByStatus, approveUser, rejectUser} = require('../services/userService.js');
const jwt = require('jsonwebtoken');
const {getIO} = require('../socket.js')

const createUser = async (req, res) => {
    const io = getIO();
    console.log(req.body);
    const {fullname, email, username, password, role} = req.body;
    const data = await userService(fullname, email, username, password, role);
    if(data.EC===0 && data.data.role==='staff'){
        io.emit('new_staff_request', {
            message: `Nhân viên mới "${fullname}" đang chờ phê duyệt`,
            user: data.data
        })
    }
    return res.status(200).json(data);
}


const handleLogin = async (req, res) => {
    const {identifier, password} = req.body;
    const data = await loginService(identifier, password);
    return res.status(200).json(data);
}

const handleStatus = async (req, res) => {
    const status = await statusService(req.user.id);
    return res.json(status);
}

const handleGetUsers = async (req, res) => {
    try {
        const status = req.query.status || 'all';
        console.log(status)
        const data = await getUsersByStatus(status);
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ EC: -1, EM: "Lỗi server" })
    }
}

const handleApproveUser = async (req, res) => {
    const io = getIO();
    try {
        const {id} = req.params;
        const data = await approveUser(id);
        if(data.EC ===0){
            io.to(`user_${id}`).emit('account_approved', {
                userID: id,
                message: "Tài khoản của bạn đã được phê duyệt"
            })
        }
        return res.status(200).json(data)
    } catch (error) {
         return res.status(500).json({ EC: -1, EM: "Lỗi server" })
    }
}

const handleRejectUser = async (req, res) => {
    const io = getIO();
    try {
        const {id} = req.params;
        const data = await rejectUser(id);
        if(data.EC === 0){
            io.to(`user_${id}`).emit('account_rejected',{
                userID: id,
                message: "Tài khoản của bạn đã bị từ chối"
            })
        }
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ EC: -1, EM: "Lỗi server" })

    }
}



module.exports = {
    createUser,handleLogin,handleStatus,handleGetUsers,handleApproveUser, handleRejectUser
}