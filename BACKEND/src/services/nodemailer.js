import dotenv from "dotenv";
dotenv.config();

import nodemailer from 'nodemailer';
import {htmlData} from "../../whatsapp-data-main/EmailOtpFormat.js";

const transporter = nodemailer.createTransport({
service: 'gmail',
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const verifyConnection=async ()=>{
    try {
        await transporter.verify();
        console.log("Server is ready to take our messages");
    } catch (err) {
        console.error("Verification failed:", err);
    }
}

const sendOtpToMail=async (email,otp)=>{
    try {
        const info = await transporter.sendMail({
            from: `happy chat ${process.env.EMAIL_USER}`,
            to: email,
            subject: 'Verification Code',
            html: htmlData(otp)
        });
        console.log("Email sent successfully:", info.response);
    } catch (err) {
        console.error("Error sending email:", err);
    }
}

export {verifyConnection, sendOtpToMail};

