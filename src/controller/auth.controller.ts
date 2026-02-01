import { Request,Response } from "express";
import { wrapAsyncHandler } from "../utils/errorHandler";
import User from "../models/User"
import { generateToken } from "../utils/jwthandler";
export const Register_User = wrapAsyncHandler(async(req:Request,res:Response)=>{
    const { phoneNumber } = req.body;

        // 1️⃣ Validate phone number
        if (!phoneNumber) {
            return res.status(400).json({
                success: false,
                message: "Phone number is required",
            });
        }

        // 2️⃣ Check if user already exists
        const existingUser = await User.findOne({ phoneNo:phoneNumber });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already registered with this phone number",
            });
        }

        // 3️⃣ Create new user (only phone number for now)
        const user = await User.create({
            phoneNo:phoneNumber,
        });

        const token = generateToken(user._id.toString());
        
        // 4️⃣ Send response
        res.status(201).json({
            success: true,
            message: "Phone number registered successfully",
            user: {
                id: user._id,
                phoneNumber: user.phoneNo,
            },
            token,
        });
});

export const Login_User = wrapAsyncHandler(
    async (req: Request, res: Response) => {
        const { phoneNumber } = req.body;

        if (!phoneNumber) {
            return res.status(400).json({
                success: false,
                message: "Phone number is required",
            });
        }

        const user = await User.findOne({ phoneNo:phoneNumber });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const token = generateToken(user._id.toString());

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user,
        });
    }
);

