require('dotenv').config();
const express = require('express'); //commonjs
const configViewEngine = require('./config/viewEngine');
const apiRoutes = require('./routes/api');
const connection = require('./config/database');
const http = require("http");
const cors = require('cors');
const socketManager = require('./socket')

const app = express();
const port = process.env.PORT || 8888;

app.use(cors());

//config req.body
app.use(express.json()) // for json
app.use(express.urlencoded({ extended: true })) // for form data


const server = http.createServer(app);

    io = socketManager.init(server)

io.on('connection', (socket) => {
    console.log('Client kết nối:  ', socket.id);
    socket.on('join_room', (userID) => {
        socket.join(userID)
        console.log(`Socket ${socket.id} joined room: ${userID}`) // ← thêm
    })

    socket.on('disconnect', () => {
        console.log('Client ngắn kết nối: ', socket.id)
    })
})

//config template engine
configViewEngine(app);


app.use('/v1/api/', apiRoutes);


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

