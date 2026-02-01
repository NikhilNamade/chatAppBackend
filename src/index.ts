import dotenv from "dotenv";
dotenv.config();
import express from "express"
import authRoutes from "./route/auth.route";
import userRoutes from "./route/user.route"
import msgRoutes from "./route/msg.route";
import connectTomongoose from "./db/db";
import { Server, Socket } from "socket.io";
import http from "http"
import cors from "cors";

connectTomongoose();
const app = express();
const port = 3000;

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        credentials: true,
    },
    allowEIO3: true,
})

const userSocketMap = new Map();
const socketUserMap = new Map();
io.on("connection", (socket: Socket) => {
    console.log(`User connected ${socket.id}`);
    console.log(socket.handshake.query.userId);

    const userId = String(socket.handshake.query.userId);

    if (userId && userId !== "undefined") {


        const existingSocketId = userSocketMap.get(userId);
        if (existingSocketId) {
            io.sockets.sockets.get(existingSocketId)?.disconnect(true);
        }

        userSocketMap.set(userId, socket.id);
        socketUserMap.set(socket.id, userId);

        io.emit("getOnlineUser", Array.from(userSocketMap.keys()));
        console.log(Array.from(userSocketMap.keys()));
    } else {
        return;
    }

    socket.on("sendMsg", ({ receiverId, message, timestamp }, callback) => {
        const receiverSocketId = userSocketMap.get(receiverId);

        if (receiverSocketId) {
            io.to(receiverSocketId).emit("receiveMessage", {
                senderId: socketUserMap.get(socket.id),
                message,
                timestamp
            });

            callback?.({ success: true });
        } else {
            callback?.({ success: false, reason: "User offline" });
        }
    });


    socket.on("disconnect", () => {
        const userId = socketUserMap.get(socket.id);

        if (userId) {
            userSocketMap.delete(userId);
            socketUserMap.delete(socket.id);

            io.emit("getOnlineUser", Array.from(userSocketMap.keys()));
            console.log("Updated online users:", Array.from(userSocketMap.keys()));
        }

        console.log(`User disconnected ${socket.id}`);
    })
    socket.on("logout", (userId: string) => {
        const socketId = userSocketMap.get(userId);
        if (socketId) {
            io.sockets.sockets.get(socketId)?.disconnect(true);
        }
    });
})
app.use(cors(
    {
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
        credentials: true,
    }
))
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/msg", msgRoutes);
server.listen(port, () => {
    console.log(`Server is running on ${port}`)
})