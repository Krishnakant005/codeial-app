module.exports.chatSockets = function (socketServer) {
  const io = require("socket.io")(socketServer, {
    cors: {
      origin: "http://localhost:8000",
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("New Socket Connected:", socket.id);

    // Join Room
    socket.on("join_room", (data) => {
      socket.join(data.chatroom);

      console.log(`${data.user_name} joined room: ${data.chatroom}`);

      io.to(data.chatroom).emit("user_joined", data);
    });

    // Send Message
    socket.on("send_message", (data) => {
      io.to(data.chatroom).emit("receive_message", {
        message: data.message,
        user_name: data.user_name,
        user_email: data.user_email,
      });
    });

    // Disconnect
    socket.on("disconnect", () => {
      console.log("Socket Disconnected:", socket.id);
    });
  });

  return io;
};
