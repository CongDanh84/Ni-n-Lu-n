const User = require("../models/user");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const userService = async (fullname, email, username, password, role) => {
    const salt = 10;
    try {
        const existingEmail = await User.findOne({email})
        if(existingEmail){
            return {
                EC: 1,
                EM: "Email đã tồn tại"
            }
        }
        const existingName = await User.findOne({username})
        if(existingName){
            return {
                EC: 2,
                EM: "Tên đăng nhập đã tồn tại"
            }
        }
        const hashpassword = await bcrypt.hash(password,salt);
        const status = role === 'staff' ? "pending" : "active"
        let result = await User.create({
            fullname: fullname,
            email: email, 
            username: username,
            password: hashpassword,
            role: role,
            status: status
        })
        return { EC: 0, EM: "Tạo tài khoản thành công", data: {
            fullname: result.fullname,
            username: result.username,
            id: result._id,
            role: result.role
        }}

    } catch (error) {
        console.log(error);
        return { EC: -1, EM: "Lỗi server" };
    }
}

const loginService = async (identifier, password) => {
    try {
        
        let user = await User.findOne({
            $or:[
                    {email: identifier},
                    {username: identifier}
                    
                ]
                
        })
        if(!user){
            return { EC: 1, EM: "Tài khoản không tồn tại" }
        }
        else{
            const isMatchPassword = await bcrypt.compare(password, user.password)
            if(!isMatchPassword){
                return {
                    EC:2,
                    EM:"Email/Password không hợp lệ"
                }
            }
            if(user.status==='pending'){
                return { EC: 3, EM: "Tài khoản đang chờ admin phê duyệt", user: {id:user._id} }
            }
            if (user.status === 'rejected') {
                return { EC: 4, EM: "Tài khoản đã bị từ chối" }
            }
                const payload = {
                    id: user.id,
                    email: user.email,
                    username: user.username,
                    role: user.role
                }
                const access_token = jwt.sign(payload, process.env.JWT_SECRET,
                    {
                        expiresIn: process.env.JWT_EXPIRE
                    }
                )
                return{
                    EC:0,
                    access_token,
                    user:{
                        id: user._id,
                        email: user.email,
                        username: user.username,
                        role: user.role,
                        fullname: user.fullname,
                        status: user.status
                    }
                } 
            
        }
        return result;

    } catch (error) {
        console.log(error);
        return null;
    }
}

const statusService = async (id) => {
        try {
            const status = await User.findById(id).select('status');
            return status;
        } catch (error) {
            console.log(error);
            return null;
        }
}

const getUsersByStatus = async (status) => {
    try {
        const query = status === 'all'? {role: 'staff'} : {role: 'staff', status : status}
        const users = await User.find(query).select('-password').sort({createdAt: -1});
        return {
            EC: 0,
            query: query,
            data: users
        }   
    } catch (error) {
        console.log(error);
        return {EC: -1, EM: 'Lỗi Server'}
    }
}

const approveUser = async (id) => {
    try {
        const user = await User.findByIdAndUpdate(
            id,
            {status: 'active',},
            {new: true} 
        ).select('-password');
        if(!user){
            return {
                EC: 1,
                EM: "Không tìm thấy user"
            }
        }
        return {
            EC: 0,
            data: user
        }
    } catch (error) {
        console.log(error);
        return { EC: -1, EM: "Lỗi server" }
    }
}

const rejectUser = async (id) => {
    try {
        const users = await User.findByIdAndUpdate(
            id,
            {status: 'rejected'},
            {new: true}
        ).select('-password');
        if(!users){
            return{
                EC: 1,
                EM: "Không tìm thấy user"
            }
        }
        return {
            EC: 0,
            data: users
        }
    } catch (error) {
        console.log(error);
        return { EC: -1, EM: "Lỗi server" }
    }
}



module.exports = {
    userService, loginService, statusService, getUsersByStatus, approveUser, rejectUser
}