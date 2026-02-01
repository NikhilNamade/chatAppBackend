import mongoose from "mongoose";
import { wrapAsyncHandler } from "../utils/errorHandler";
import { Response,Request } from "express";
import Msg from "../models/Message";

export const sendMsg = wrapAsyncHandler(async(req:Request,res:Response)=>{
    const { receiverId, textMsg } = req.body;
    const senderId = req.userId;

    // 🔐 Safety checks
    if (!senderId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!receiverId || !textMsg) {
      return res
        .status(400)
        .json({ message: "receiverId and textMsg are required" });
    }

    // Optional: validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(receiverId)) {
      return res.status(400).json({ message: "Invalid receiverId" });
    }

    const message = await Msg.create({
      senderId: new mongoose.Types.ObjectId(senderId),
      receiverId: new mongoose.Types.ObjectId(receiverId),
      textMsg,
    });

    return res.status(201).json({
      message: "Message sent successfully",
      data: message,
    });
})

export const getMyMessages = wrapAsyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.userId;
    const receiverId  = req.params.receiverId as string; // or req.query / req.body

    if (!userId) {
      return res.status(401).json({ success:false,message: "Unauthorized" });
    }

    if (!receiverId) {
      return res.status(400).json({success:false,message: "Receiver ID is required" });
    }

    const senderObjectId = new mongoose.Types.ObjectId(userId);
    const receiverObjectId = new mongoose.Types.ObjectId(receiverId);

    const messages = await Msg.find({
      $or: [
        {
          senderId: senderObjectId,
          receiverId: receiverObjectId,
        },
        {
          senderId: receiverObjectId,
          receiverId: senderObjectId,
        },
      ],
    })
      .sort({ createdAt: 1 }) // oldest → newest
      .populate("senderId", "name profilepic")
      .populate("receiverId", "name profilepic");

    return res.status(200).json({
      success:true,
      count: messages.length,
      data: messages,
    });
  }
);
