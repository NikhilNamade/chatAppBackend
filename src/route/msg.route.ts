import express,{Router} from "express";
import { authMiddleware } from "../utils/jwthandler";
import { getMyMessages, sendMsg } from "../controller/msg.controller";

const route = Router();
route.post("/sendMsg",authMiddleware,sendMsg)
route.get("/getmsg/:receiverId",authMiddleware,getMyMessages);
export default route;