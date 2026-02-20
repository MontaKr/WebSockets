import {WebSocketServer, WebSocket} from 'ws'

const wss = new WebSocketServer({ port : 8080});

// 0 : Connecting
// 1 : Open (The only state where you can safely .send())
// 2 : Closing
// 3 : Closed

// 새로운 클라이언트가 접속할 때마다 실행
wss.on('connection', (socket, request)=>{
  const ip =request.socket.remoteAddress;

  // 클라이언트가 메시지를 보낼 때마다 실행
  socket.on('message', (rawData)=>{
    const message = rawData.toString();

    console.log({rawData});
    
    wss.clients.forEach((client)=>{
      // 클라이언트가 OPEN 상태면. 클라이언트에 메시지를 전송
      if(client.readyState === WebSocket.OPEN ) client.send(`Server Broadcast : ${message}`)
    })
  })

  socket.on('error', (err)=>{
    console.error(`Error : ${err.message} : ${ip}`);
  })

  socket.on('close', ()=>{
    console.log('Client Disconnected');
  })
})

console.log("WebSocket Server is live on ws://localhost:8080")