
import { io } from "socket.io-client";
import readline from "node:readline";

const socket = io("http://localhost:5000");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

socket.on("connect", () => {
    console.log("Connected to chat server!");
    console.log("Your ID:", socket.id);

    askMessage();
});

socket.on("chatMessage", (data) => {
    console.log("\nNew message:", data);
});

function askMessage() {
    rl.question("Enter your message: ", (message) => {
        socket.emit("chatMessage", {
            username: "Shreya",
            message: message
        });

        askMessage();
    });
}

socket.on("disconnect", () => {
    console.log("Disconnected from server");
});
