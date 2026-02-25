require('dotenv').config();
const app = require('./src/app');
const { createServer } = require("http");
const { Server } = require("socket.io");
const generateResponse = require('./src/service/ai.service');
const { text } = require('stream/consumers');




const httpServer = createServer(app);
const io = new Server(httpServer, { /* options */ });

const chatHistory = [

];



io.on("connection", (socket) => {
  console.log("a user connected");

  socket.on("disconnect", () => {
    console.log("a user disconnected");

  })
  socket.on("vinamra", async (prompt) => {
    chatHistory.push({
      role: "user",
      parts: [{ text: prompt }]

    })

    const result = await generateResponse(chatHistory);

    chatHistory.push(
      {
        role: "model",
        parts: [{ text: result }]
      })

    socket.emit("aianswer", result);


  })



});

httpServer.listen(3000, () => {
  console.log("server is running on port 3000");

})