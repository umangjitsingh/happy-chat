import express from "express";
import {
    logout,
    sendOtp,
    updateProfile,
    verifyOtp,
    getMe,
    getFriendProfile,
   getAllUsersWithConversationWithLoggedInUser} from "../controllers/user.controller.js";
import {authM} from "../middleware/authM.js";
import {upload} from "../middleware/multer.js";

const userRouter = express.Router();


// AUTH
userRouter.post("/auth/send-otp", sendOtp);
userRouter.post("/auth/verify-otp", verifyOtp);
userRouter.get("/auth/logout", authM,logout)
userRouter.get("/auth/get-me",authM, getMe)

// PROFILE
userRouter.post("/edit/profile", authM, upload.single('profilePicture'), updateProfile)
userRouter.get("/get-friend-profile/:id", authM, getFriendProfile)

// USERS LIST
userRouter.get("/all", authM, getAllUsersWithConversationWithLoggedInUser);



export default userRouter;