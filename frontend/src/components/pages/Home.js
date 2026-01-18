import React, { useState, useEffect } from 'react';

export default function Home() {
  const [socket, setSocket] = useState(null);
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState('Connecting...');

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:7000');
    setSocket(ws);

    ws.onopen = function () {
      setStatusMessage("Connected to the WebSocket server");
    };

    ws.onmessage = function (event) {
      displayMessage(event.data, "server");
    };

    ws.onclose = function () {
      setStatusMessage("Disconnected from the WebSocket server");
    };

    return () => ws.close(); // Cleanup on component unmount
  }, []);

  function displayMessage(message, sender) {
    const messageContainer = document.getElementById('messages');
    const messageElement = document.createElement('div');
    messageElement.className = `message ${sender}`;
    messageElement.textContent = `${sender}: ${message}`;
    messageContainer.appendChild(messageElement);
    messageContainer.scrollTop = messageContainer.scrollHeight; // Auto-scroll to latest message
  }

  function sendMessage() {
    if (socket && message.trim()) {
      socket.send(message); // Send the message to the WebSocket server
      displayMessage(message, "you"); // Display it on the sender's side
      setMessage(''); // Clear the input after sending
    }
  }

  return (
    <div className="container">
      <h1 className="header">WebSocket Chat Client</h1>
      <p className="connection-status">{statusMessage}</p>
      <div id="messages" className="messages"></div>
      <div className="input-container">
        <input
          type="text"
          id="messageInput"
          placeholder="Enter your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="input"
        />
        <button onClick={sendMessage} className="button">Send</button>
      </div>
    </div>
  );
}
