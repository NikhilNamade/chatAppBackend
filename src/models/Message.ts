import mongoose, { Schema, Document } from "mongoose";

export interface Message extends Document {
  senderId: mongoose.Types.ObjectId;
  receiverId: mongoose.Types.ObjectId;
  textMsg: string;
}

const messageSchema = new Schema<Message>(
  {
    senderId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    receiverId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    textMsg: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

const Msg = mongoose.model<Message>("Msg", messageSchema);
export default Msg;
