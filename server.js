'use strict';

const express = require('express');
const { WebSocketServer } = require('ws');
const path = require('path');

const PORT = process.env.PORT || 3000;
const INDEX = path.join(__dirname, 'index.html');

const server = express()
  .use('/src', express.static(path.join(__dirname, 'src')), (req, res) => res.sendStatus(404))
  .use((req, res) => res.sendFile(INDEX))
  .listen(PORT, () => console.log(`Listening on ${ PORT }`));

const wss = new WebSocketServer({ server, maxPayload: 1024 });

// The server only hands out its clock. Every client works out the current
// animation frame and music position from it, so there is no state to keep and
// a restart does not move anybody.
wss.on('connection', (ws, req) => {
  console.log('Client connected');
  // Lets the OS notice clients that vanished without closing the connection.
  req.socket.setKeepAlive(true, 30000);

  ws.on('message', (data) => {
    const now = Date.now();
    let message;
    try {
      message = JSON.parse(data);
    } catch (err) {
      return;
    }
    if (message && message.event === 'ping') {
      ws.send(JSON.stringify({ event: 'time', sent: message.sent, now }));
    }
  });
  // Without a listener a single malformed frame would take the server down.
  ws.on('error', (err) => console.log(`Client error: ${ err.message }`));
  ws.on('close', () => console.log('Client disconnected'));
});
