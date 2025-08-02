//mcp-server.mjs

import { Server } from 'socket.io';


//start Socket.io server on ws:localhost:8081
const io = new Server(8081, {
  cors: {
    origin: "http://127.0.0.1:8080", // or "http://localhost:8080" if that's what you use
    methods: ["GET", "POST"],
  },
});
console.log('Server running on http://localhost:8081');


io.on('connection', (socket) => {
    console.log('A client connected');
    
    socket.on('actions', (msg) => {
        console.log('Received:', msg);
        socket.emit('actions', msg); // Echo the message back
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

