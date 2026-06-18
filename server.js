const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static frontend files from a folder named 'public'
app.use(express.static('public'));

let sharedText = "";

io.on('connection', (socket) => {
    // Send the current text to whoever just connected
    socket.emit('init-text', sharedText);

    // Listen for text changes from any user
    socket.on('text-update', (data) => {
        sharedText = data;
        // Share this update with every other connected window
        socket.broadcast.emit('text-update', data);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is perfectly running on http://localhost:${PORT}`);
});
