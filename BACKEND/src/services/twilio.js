import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

const client = twilio(accountSid, authToken);

export const sendOtpToPhoneNumber = async (phoneNumber) => {
    try {
        const response = await client.verify.v2.services(process.env.TWILIO_SERVICE_SID)
            .verifications
            .create({
                to: phoneNumber,
                channel: "sms"
            })
        console.log("twilio response for sending ==>", response);
        return response
    } catch (err) {
        console.error(err);
        throw new Error("Failed to send otp");
    }
};

export const verifyOtp = async (phoneNumber, otp) => {
    try {
        const response = await client.verify.v2.services(process.env.TWILIO_SERVICE_SID)
            .verificationChecks
            .create({
                to: phoneNumber,
               code:otp
            })
        console.log("twilio response for verification ==>", response);
        return response
    } catch (err) {
        console.error(err);
        throw new Error("Failed to verify otp");
    }
};

