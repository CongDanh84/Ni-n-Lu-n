require('dotenv').config();
const express = require('express'); //commonjs
const path = require('path')
const configViewEngine = require('./config/viewEngine');
const apiRoutes = require('./routes/api');
const connection = require('./config/database');
const http = require("http");
const cors = require('cors');
const socketManager = require('./socket')
const orderRoute = require('./routes/orderApi');

const app = express();
const port = process.env.PORT || 8888;

app.use(cors());

//config req.body
app.use(express.json()) // for json
app.use(express.urlencoded({ extended: true })) // for form data

app.use('/uploads', express.static(path.join(__dirname, '../uploads')))


const server = http.createServer(app);

    io = socketManager.init(server)

io.on('connection', (socket) => {
    console.log('Client kết nối:  ', socket.id);
    socket.on('join_room', ({room, userId}) => {
    if (room === 'staff_room') {
        socket.join('staff_room');
    }
    if (userId) {
        socket.join(`user_${userId}`);  // customer join room riêng để nhận cập nhật đơn
    }
    })

    socket.on('disconnect', () => {
        console.log('Client ngắn kết nối: ', socket.id)
    })
})

//config template engine
configViewEngine(app);


app.use('/v1/api/', apiRoutes);
app.use('/v1/api/orders', orderRoute);

(async () => {
    try {
        //using mongoose
        await connection();

        server.listen(port, () => {
            console.log(`Backend Nodejs App listening on port ${port}`)
        })
    } catch (error) {
        console.log(">>> Error connect to DB: ", error)
    }
})()

