
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import sibApiV3Sdk from "sib-api-v3-sdk"; // Brevo SDK
import User from "../models/user.model.js"; // Import User model

dotenv.config();

const defaultClient = sibApiV3Sdk.ApiClient.instance;
const apiKey = defaultClient.authentications["api-key"];
apiKey.apiKey = process.env.BREVO_API_KEY;

const apiInstance = new sibApiV3Sdk.TransactionalEmailsApi();

const otpStore = {}; // Temporary storage (use Redis in production)

// **Send OTP via Brevo**
export const sendOTP = async (req, res) => {
  const { email } = req.body;

  try {
    // Check if email exists in DB
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    otpStore[email] = { otp, expiresAt: Date.now() + 5 * 60 * 1000 }; // OTP expires in 5 mins

    // Email content
    const emailData = {
      sender: { name: "Anvaya Support", email: process.env.SENDER_EMAIL },
      to: [{ email }],
      subject: "Password Reset OTP",
      htmlContent: `<p>Your OTP for password reset is: <b>${otp}</b></p>`,
    };

    // Send OTP email
    await apiInstance.sendTransacEmail(emailData);

    return res.status(200).json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Brevo Error:", error);
    return res.status(500).json({ success: false, message: "Error sending OTP" });
  }
};

// **Verify OTP**
export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  try {
    // Check if OTP exists and is valid
    if (!otpStore[email]) {
      return res.status(400).json({ success: false, message: "OTP not found or expired" });
    }

    const { otp: storedOTP, expiresAt } = otpStore[email];

    if (Date.now() > expiresAt) {
      delete otpStore[email]; // Remove expired OTP
      return res.status(400).json({ success: false, message: "OTP has expired" });
    }

    if (storedOTP != otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    // OTP verified, remove it from storage
    delete otpStore[email];

    return res.status(200).json({ success: true, message: "OTP verified successfully" });
  } catch (error) {
    console.error("OTP Verification Error:", error);
    return res.status(500).json({ success: false, message: "Error verifying OTP" });
  }
};

// **Reset Password**
export const resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    console.error("Password Reset Error:", error);
    return res.status(500).json({ success: false, message: "Error resetting password" });
  }
};
