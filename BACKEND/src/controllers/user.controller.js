import {verifyOtpTwilio} from "../services/twilio.js";
import UserModel from "../models/user.model.js";
import otpGenerator from "../config/otpGenerator.js";
import {sendOtpToMail} from "../services/nodemailer.js";
import {sendOtpToPhoneNumber} from "../services/twilio.js";
import {generateToken} from "../config/jwt.js";
import {uploadImageCloudinary} from "../services/cloudinary.js";
import blacklistedTokenModel from "../models/blacklistedToken.model.js";
import ConversationModel from "../models/conversation.model.js";

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 10 * 24 * 60 * 60 * 1000,
    path: "/",
};

export async function sendOtp(req, res) {
    try {
        const {phoneNumber, phonePrefix, email} = req.body;

        if (!email && (!phoneNumber || !phonePrefix)) {
            return res.status(400).json({message: "Email or phone details are required"});
        }

        // ---------------- EMAIL FLOW ----------------
        if (email) {
            const normalizedEmail = String(email).toLowerCase().trim();

            let user = await UserModel.findOne({email: normalizedEmail});
            if (!user) user = await UserModel.create({email: normalizedEmail});

            const otp = otpGenerator();
            const expiry = new Date(Date.now() + 5 * 60 * 1000);

            user.emailOtp = otp;
            user.emailOtpExpiry = expiry;
            await user.save();

            await sendOtpToMail(normalizedEmail, otp);

            return res.status(200).json({
                message: "OTP sent to your email",
                email: normalizedEmail,
            });
        }

        // ---------------- PHONE FLOW (TWILIO VERIFY) ----------------
        const normalizedPhoneNumber = String(phoneNumber);
        const normalizedPrefix = String(phonePrefix);
        const fullPhoneNumber = `${normalizedPrefix}${normalizedPhoneNumber}`;

        let user = await UserModel.findOne({phoneNumber: normalizedPhoneNumber, phonePrefix: normalizedPrefix});
        if (!user) {
            user = await UserModel.create({
                phoneNumber: normalizedPhoneNumber,
                phonePrefix: normalizedPrefix,
            });
        }

        // No OTP saved in DB for phone
        await sendOtpToPhoneNumber(fullPhoneNumber);

        return res.status(200).json({
            message: "OTP sent successfully",
            phoneNumber: fullPhoneNumber,
        });

    } catch (e) {
        console.error("SEND OTP ERROR:", e);
        return res.status(500).json({message: "Internal Server Error", error: e.message});
    }
}

export async function verifyOtp(req, res) {
    try {
        const {email, phoneNumber, phonePrefix, otp} = req.body;

        if (!otp) return res.status(400).json({message: "OTP is required"});

        // ---------------- EMAIL FLOW ----------------
        if (email) {
            const normalizedEmail = String(email).toLowerCase().trim();
            const user = await UserModel.findOne({email: normalizedEmail});

            if (!user) return res.status(404).json({message: "User not found"});

            const now = Date.now();

            if (!user.emailOtp || !user.emailOtpExpiry || now > user.emailOtpExpiry) {
                return res.status(401).json({message: "OTP has expired"});
            }

            if (String(user.emailOtp) !== String(otp)) {
                return res.status(401).json({message: "Invalid OTP"});
            }

            user.isVerified = true;
            user.emailOtp = null;
            user.emailOtpExpiry = null;
            await user.save();

            const token = generateToken(user._id);
            res.cookie("token", token, COOKIE_OPTIONS);

            return res.status(200).json({
                message: "Email OTP verified successfully",
                email: normalizedEmail,
            });
        }

        // ---------------- PHONE FLOW (TWILIO VERIFY) ----------------
        const fullPhoneNumber = `${phonePrefix}${phoneNumber}`;
        const user = await UserModel.findOne({phoneNumber, phonePrefix});

        if (!user) return res.status(404).json({message: "User not found"});

        const twilioResult = await verifyOtpTwilio(fullPhoneNumber, otp);

        if (twilioResult.status !== "approved") {
            return res.status(401).json({message: "Invalid or expired OTP"});
        }

        user.isVerified = true;
        await user.save();

        const token = generateToken(user._id);
        res.cookie("token", token, COOKIE_OPTIONS);

        return res.status(200).json({
            message: "Phone OTP verified successfully",
        });

    } catch (e) {
        console.error("VERIFY OTP ERROR:", e);
        return res.status(500).json({message: "Internal Server Error", error: e.message});
    }
}

export async function getMe(req, res) {
    try {
        // const user = req.user; do not display user from this right away as it may have been updated but token was created at the time of login , so it will give old data
        // always use id of login user and fetch from db with that data
        const userId = req.user._id
        const user = await UserModel.findById(userId).select("username about profilePicture email phoneNumber phonePrefix isVerified");
        if (!user) {
            return res.status(404).json({message: "User not found"});
        }
        return res.status(200).json(user);
    } catch (e) {
        return res.status(500).json({message: "Internal Server Error", error: e.message});
    }
}

export async function updateProfile(req, res) {
    try {
        // console.log("Update profile request received");

        const {username, about} = req.body;
        const loggedInUser = req.user;

        if (!loggedInUser) {
            return res.status(404).json({message: "User not found"});
        }

        // ---------------- VALIDATION ----------------
        if (username) {
            if (username.length < 2 || username.length > 40) {
                return res.status(400).json({
                    message: "Username must be between 2 and 40 characters"
                });
            }
            loggedInUser.username = username;
        }

        if (about) {
            if (about.length < 2 || about.length > 200) {
                return res.status(400).json({
                    message: "About must be between 2 and 200 characters"
                });
            }
            loggedInUser.about = about;
        }

        // ---------------- IMAGE UPLOAD ----------------
        if (req.file) {
            console.log("File detected, size:", req.file.buffer.length, "bytes");
            console.log("Starting Cloudinary upload...");

            const uploadResult = await uploadImageCloudinary(req.file.buffer);
            loggedInUser.profilePicture = uploadResult.secure_url;
        } else {
            console.log("No file uploaded, updating text fields only");
        }

        // ---------------- SAVE USER ----------------
        console.log("Saving user to database...");
        await loggedInUser.save();

        // ---------------- FETCH FRESH USER ----------------
        const freshUser = await UserModel.findById(loggedInUser._id)
            .select("username about profilePicture");

        return res.status(200).json({
            message: "Profile updated successfully",
            user: freshUser,
        });

    } catch (e) {
        // console.error("UPDATE PROFILE ERROR:", e);
        return res.status(500).json({
            message: "Internal Server Error",
            error: e.message,
        });
    }
}

export async function logout(req, res) {
    try {
        const token = req.cookies.token;
        if (!token) return res.status(400).json({message: "No token to logout"});
        await blacklistedTokenModel.create({token});
        console.log(`${token} is blacklisted`);

        res.clearCookie("token", token);
        return res.status(200).json({message: "User logged out successfully"});
    } catch (e) {
        return res.status(500).json({message: `Logout error: ${e.message}`});
    }
}

export async function getFriendProfile(req, res) {
    try {
        const user = await UserModel.findById(req.params.id).select("username about profilePicture");

        if (!user) return res.status(404).json({message: "User not found"});
        return res.status(200).json(user);
    } catch (e) {
        console.error("GET USER PROFILE ERROR:", e);
        return res.status(500).json({message: "Internal Server Error", error: e.message});
    }
}

export async function getAllUsersWithConversationWithLoggedInUser(req, res) {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        // 1. Fetch users (excluding logged-in)
        const users = await UserModel.find({
            _id: { $ne: req.user._id }
        })
            .select("username about profilePicture lastSeen isOnline phoneNumber phonePrefix")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean();

        const totalUsers = await UserModel.countDocuments({
            _id: { $ne: req.user._id }
        });

        // Extract user IDs for batch conversation lookup
        const userIds = users.map(u => u._id);

        // 2. Fetch all conversations in ONE query (fixes N+1 problem)
        const conversations = await ConversationModel.find({
            $and: [
                { participants: req.user._id },
                { participants: { $in: userIds } }
            ]
        })
            .populate({
                path: "lastMessage",
                select: "content createdAt sender receiver"
            })
            .lean();

        // Convert conversations into a map for O(1) lookup
        const conversationMap = new Map();
        conversations.forEach(conv => {
            const otherUserId = conv.participants.find(
                id => id.toString() !== req.user._id.toString()
            );
            conversationMap.set(otherUserId.toString(), conv);
        });

        // 3. Attach conversation to each user
        const usersWithConversation = users.map(user => ({
            ...user,
            conversation: conversationMap.get(user._id.toString()) || null
        }));

        return res.status(200).json({
            page,
            totalPages: Math.ceil(totalUsers / limit),
            totalUsers,
            users: usersWithConversation
        });

    } catch (e) {
        console.error("GET ALL USERS ERROR:", e);
        return res.status(500).json({
            message: "Internal Server Error",
            error: e.message
        });
    }
}
