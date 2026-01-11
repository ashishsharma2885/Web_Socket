const express = require("express")
const http = require("http")
const path = require("path")
const { Server } = require('socket.io');

const app = express()
const server = http.createServer(app)
const io = new Server(server)
app.use(express.static(path.resolve('./public')))

// Serve HTML file
app.get("/", (req, res) => {
  res.sendFile('index.html')
})

io.on('connection', (socket) => {
  console.log('a user connected');
});


server.listen(5000, () => {
  console.log("Server is listening on http://localhost:5000")
})
