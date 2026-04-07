// import bcrypt from "bcrypt";
// import userModel from "../models/user.model.js";
// import {generateToken} from "../config/jwt.js";
// import blacklistedTokenModel from "../models/blacklistedToken.model.js";

// export async function register(req, res){
//     try{
//         const { email, password, username } = req.body;
//         if(!email || !password || !username) return res.status(400).json({message:"All fields are required"});
//
//         const isUserAlreadyPresent = await userModel.findOne({
//             $or: [{username}, {email}]
//         });
//
//         if (isUserAlreadyPresent) {
//             return res.status(400).json({message: "User already present"});
//         }
//
//         const hashPassword=await bcrypt.hash(password,8);
//         const user=await userModel.create({username,email,password:hashPassword});
//
//         const token=generateToken(user._id);
//
//         // Secure cookie options for production
//         const cookieOptions = {
//             httpOnly: true,        // Prevents JavaScript access (XSS protection)
//             secure: process.env.NODE_ENV === 'production',  // Only send over HTTPS in production
//             sameSite: 'strict',    // CSRF protection - prevents cross-site requests
//             maxAge: 24 * 60 * 60 * 1000,  // 1 day (matches JWT expiration)
//             path: '/'              // Available across entire domain
//         };
//
//         res.cookie("token", token, cookieOptions);
//         return res.status(201).json({message:"User created successfully", user});
//
//     }catch (e) {
//         return res.status(500).json({message:"Internal Server Error",error: e});
//     }
// }
//
// export async function login(req, res){
//     try{
//         const { email, password } = req.body;
//         if(!email || !password) return res.status(400).json({message:"All fields are required"});
//
//         const user=await userModel.findOne({email});
//         if(!user) return res.status(404).json({message:"User not found"});
//
//         const isPasswordMatch=await bcrypt.compare(password,user.password);
//         if(!isPasswordMatch) return res.status(401).json({message:"Invalid credentials"});
//
//         const token=generateToken(user._id);
//         const cookieOptions = {
//             httpOnly: true,        // Prevents JavaScript access (XSS protection)
//             secure: process.env.NODE_ENV === 'production',  // Only send over HTTPS in production
//             sameSite: 'strict',    // CSRF protection - prevents cross-site requests
//             maxAge: 24 * 60 * 60 * 1000,  // 1 day (matches JWT expiration)
//             path: '/'              // Available across entire domain
//         };
//         res.cookie("token",token,cookieOptions);
//         return res.status(200).json({message:"Login successful", user});
//     }catch (e) {
//         return res.status(500).json({message:"Internal Server Error",error: e});
//     }
// }
//
// export async function logout(req, res){
//     try{
//         const token=req.cookies.token;
//
//         if(!token) return res.status(400).json({message:"No token found"});
//         if(token) await blacklistedTokenModel.create({token});
//         res.clearCookie("token");
//         return res.status(200).json({message:"Logout successful"});
//     }catch (e) {
//         return res.status(500).json({message:"Internal Server Error",error: e});
//     }
//
// }
//


import otpGenerator from "../config/otpGenerator.js";
import UserModel from "../models/user.model.js";
import {sendOtpToMail} from "../services/nodemailer.js";
import {sendOtpToPhoneNumber} from "../services/twilio.js";

export async function sendOtp(req, res) {
    try {
        const {phoneNumber, phonePrefix, email} = req.body;

        // 1. Validate input
        if (!email && (!phoneNumber || !phonePrefix)) {
            return res.status(400).json({message: "Email or phone details are required"});
        }

        // 2. Generate OTP + expiry
        const otp = otpGenerator();
        const expiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

        // ---------------- EMAIL OTP FLOW ----------------
        if (email) {
            const existingUser = await UserModel.findOne({email});

            const user = existingUser
                ? existingUser
                : await UserModel.create({email});

            user.emailOtp = otp;
            user.emailOtpExpiry = expiry;
            await user.save();

            await sendOtpToMail(email, otp);

            return res.status(200).json({
                message: "OTP sent to your email",
                email
            });
        }

        // ---------------- PHONE OTP FLOW ----------------
        const existingUser = await UserModel.findOne({phoneNumber});

        const user = existingUser
            ? existingUser
            : await UserModel.create({phoneNumber, phonePrefix});

        const fullPhoneNumber = `${phonePrefix}${phoneNumber}`;

        user.phoneOtp = otp;
        user.phoneOtpExpiry = expiry;
        await user.save();

        await sendOtpToPhoneNumber(fullPhoneNumber);

        return res.status(200).json({
            message: "OTP sent successfully",
            phoneNumber: fullPhoneNumber
        });

    } catch (e) {
        console.error(e);
        return res.status(500).json({
            message: "Internal Server Error",
            error: e.message
        });
    }
}

export async function verifyOtp(req, res) {
    try {

    } catch (e) {

    }
}