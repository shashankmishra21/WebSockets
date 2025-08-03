import { WebSocketServer } from 'ws';
const wss = new WebSocketServer({ port: 8080 }); // this is our server and our client is postman/mobile-app/
wss.on('connection', function (socket) {
    console.log("user connected");
    // setInterval(() => {
    // socket.send('current price of solana is' + Math.random());   //. send ==> server send it to client
    // },500);
    socket.on('message', (e) => {
        if (e.toString() == 'ping') {
            socket.send('pong');
        }
    });
});
//# sourceMappingURL=index.js.map