
import { Server } from "socket.io";

const initializeSocket = (httpServer) => {

    const io = new Server(httpServer, {
        cors: {
            origin: "*",
            methods: ["GET", "POST"]
        }
    });

    io.on("connection", (socket) => {

        console.log("User connected:", socket.id);

        // Join general chat room
        socket.join("general");

        console.log(socket.id, "joined room general");

        // Receive and broadcast messages
        socket.on("chatMessage", (data) => {

            console.log(
                `[general] ${data.username}: ${data.message}`
            );

            io.to("general").emit("chatMessage", data);

        });

        // Handle user disconnection
        socket.on("disconnect", () => {

            console.log("User disconnected:", socket.id);

        });

    });

    return io;
};

export default initializeSocket;
