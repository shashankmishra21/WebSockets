import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port : 8080}); // this is our server and our client is postman/mobile-app/

wss.on('connection' , function(socket){      // handler message if connection established , give it to socket 
    console.log("user connected");             
   // setInterval(() => {
       // socket.send('current price of solana is' + Math.random());   // send ==> server send this to client
   // },500);

    socket.on('message', (e) =>{                        // (.on) ==> client send this to server
        if(e.toString() == 'ping'){
            socket.send('pong');
        } 
    })
})
