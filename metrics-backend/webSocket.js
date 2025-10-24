const express = require('express');
const cors = require('cors');
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const port = 8001;

// Create HTTP server and attach Socket.IO to it
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all origins for development
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json({ limit: '10mb' }));


// Route to handle the root endpoint
app.get('/', (req, res) => {
  res.send('Welcome to the web socket server!');
});


// Listen for WebSocket connections
io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);
    // Example: Emit a welcome message
  socket.emit("notification", { message: "Welcome to the admin dashboard!" });

  // Handle disconnection
  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
  });
});


app.post("/send-notification", (req, res) => {
    const { message } = req.body; // Expecting a JSON body with a "message" field
    io.emit("notification", { message }); // Broadcast notification to all clients
    res.status(200).send("Notification sent!");
  });


server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});