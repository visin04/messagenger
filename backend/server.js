const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 7000 });

wss.on("connection", ws => {
    console.log(`Client connected. Total clients: ${wss.clients.size}`);

    ws.send(`Welcome to the WebSocket server!`);

    ws.on('message', (message) => {
        console.log(`Received from client: ${message}`);

        // Broadcast the received message to all connected clients
        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(`Client says: ${message}`);
            }
        });
    });


    ws.on('close', () => {
        console.log(`Client disconnected. Total clients: ${wss.clients.size}`);
    });
});

console.log(`WebSocket server is running on port 7000.`);
