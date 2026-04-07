
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        // Phone-based onboarding (optional at schema level)
        phoneNumber: {
            type: Number,
            // no "required" here – controller decides when it's needed
            unique: true,
            sparse: true, // allows many users without phoneNumber
        },

        phonePrefix: {
            type: String,
            // also optional – only required in phone OTP flow
        },

        // Email-based onboarding (optional at schema level)
        email: {
            type: String,
            unique: true,
            sparse: true, // allows many users without email
            trim: true,
            lowercase: true,
            validate: {
                validator: function (value) {
                    if (!value) return true; // allow empty if not using email
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return emailRegex.test(value);
                },
                message: "Invalid email address",
            },
        },

        // OTP fields
        emailOtp: {
            type: String,
        },

        emailOtpExpiry: {
            type: Date,
        },

        // You can also add phoneOtp if you plan SMS OTP
        phoneOtp: {
            type: String,
        },

        phoneOtpExpiry: {
            type: Date,
        },

        // Profile fields (optional, can be completed later)
        username: {
            type: String,
            trim: true,
        },

        profilePicture: {
            type: String,
        },

        about: {
            type: String,
        },

        lastSeen: {
            type: Date,
        },

        isOnline: {
            type: Boolean,
            default: false,
        },

        isVerified: {
            type: Boolean,
            default: false,
        },

        agreed: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

// Optional: ensure at least one of email or phone exists on "complete" users
// You can add this later if you introduce a "completed" flag.

const UserModel = mongoose.model("User", userSchema);
export default UserModel;

