import { AuthRequest } from "../middleware/AuthUser";
import UserSchema from "../models/User";
import { uploadToCloudinary } from "../utils/cloudinary";
import { wrapAsyncHandler } from "../utils/errorHandler";
import { Request,Response } from "express";


export const getAllUsers = wrapAsyncHandler(
    async (_req: Request, res: Response) => {
        const users = await UserSchema.find();
        res.json({ success: true, users });
    }
);


export const getUserByPhone = wrapAsyncHandler(
    async (req: Request, res: Response) => {
        const { phoneNumber } = req.params;

        const user = await UserSchema.findOne({ phoneNo:phoneNumber });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.json({ success: true, user });
    }
);


export const getUserByToken = wrapAsyncHandler(
    async (req: AuthRequest, res: Response) => {
        const user = await UserSchema.findById(req.userId);

        res.json({
            success: true,
            user,
        });
    }
);

export const updateUserProfile = wrapAsyncHandler(
    async (req: Request, res: Response) => {
        const { phoneNumber } = req.params;
        const { name } = req.body;

        const updateData: Record<string, any> = {};

        // optional name
        if (name) {
            updateData.name = name;
        }

        // optional profile image
        if (req.file) {
            const profilePicUrl = await uploadToCloudinary(req.file.buffer);
            updateData.profilepic = profilePicUrl;
        }

        // If nothing to update
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No data provided to update",
            });
        }
        console.log(updateData);
        console.log(phoneNumber);
        const updatedUser = await UserSchema.findOneAndUpdate(
            { phoneNo:phoneNumber },
            { $set: updateData },
            { new: true }
        );
        console.log(updatedUser);
        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: updatedUser,
        });
    }
);
