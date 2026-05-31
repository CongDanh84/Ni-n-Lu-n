let io;

const init = (server) => {
    const { Server } = require('socket.io')
    io = new Server(server, {
        cors: {
            origin: 'http://localhost:5173',
            methods: ['GET', 'POST']
        }
    })
    return io
}

const getIO = () => io

module.exports = { init, getIO }