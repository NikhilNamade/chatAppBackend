import { Router } from "express";
import {
    getAllUsers,
    getUserByPhone,
    getUserByToken,
    updateUserProfile,
} from "../controller/user.controller";
import { AuthUser } from "../middleware/AuthUser";
import multer from "multer";
const route  = Router();
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB max
    },
    fileFilter: (_req, file, cb) => {
        if (!file.mimetype.startsWith("image/")) {
            cb(new Error("Only image files are allowed"));
        } else {
            cb(null, true);
        }
    },
});
route.get("/getallUser",getAllUsers);
route.get("/phone/:phoneNumber", getUserByPhone);
route.get("/me", AuthUser, getUserByToken);
route.patch(
    "/update/:phoneNumber",
    upload.single("profilePic"), // optional image
    updateUserProfile
);

export default route;