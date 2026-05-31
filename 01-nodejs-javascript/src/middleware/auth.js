const jwt = require('jsonwebtoken')

const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader){
            return res.status(401).json({
                EC: 401,
                EM: "Không có token"
            })
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            EC: 401,
            EM: "Token không hợp lệ hoặc đã hết hạn"
        })
    }
}

const verifyAdmin = (req, res, next) => {
    if(req.user.role !== 'admin'){
        return  res.status(403).json(
            {
                EC: 403,
                EM: "Không có quyền truy cập"
            }
           
        )
    }
    next();
}

module.exports = {
    verifyToken,verifyAdmin
}