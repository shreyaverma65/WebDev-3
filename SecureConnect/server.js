
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import protectedRoutes from "./routes/protectedRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import { createServer } from "http";
import initializeSocket from "./config/socket.js";
dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);
app.use("/api/notes", noteRoutes);
const httpServer = createServer(app);

const io = initializeSocket(httpServer);

app.get("/", (req, res) => {
    res.send("Secure Connect Server is Running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    httpServer.listen(PORT, () => {
    console.log("Server running on port", PORT);
    });
};

startServer();
