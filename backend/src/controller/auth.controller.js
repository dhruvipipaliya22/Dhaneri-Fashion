import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../model/auth.model.js";
// import nodemailer from "nodemailer"

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("Signup data:", req.body);

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, Email and Password are required" });
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

    if (!nameRegex.test(name)) {
      return res.status(400).json({ message: "Invalid name format (only letters and spaces allowed)" });
    }

    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 6 characters, include 1 uppercase, 1 lowercase and 1 number",
      });
    }

    const emailExist = await User.findOne({ email });
    if (emailExist) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const allUsers = await User.find({});
    for (const u of allUsers) {
      const match = await bcrypt.compare(password, u.password);
      if (match) {
        return res.status(400).json({ message: "Password is already used by another user" });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    return res.status(201).json({
      message: "User created successfully !!",
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const JWT_SECRET = process.env.JWT_SECRET;
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and Password are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found !!" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword)
      return res.status(400).json({ message: "Invalid credentials !!" });

    if (!JWT_SECRET)
      throw new Error("JWT_SECRET is not defined in environment variables");

    const payload = { id: user._id, email: user.email,password:user.password };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });

    console.log("Login successful for user:", user.email,user.password);

    return res.json({
      message: "Login successful !!",
      token,
      user: { id: user._id, email: user.email, password:user.password},
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// FORGOT PASSWORD
// export const forgotPassword = async (req, res) => {
//   try {
//     const { email } = req.body;

//     if (!email) {
//       return res.status(400).json({ message: "Email is required" });
//     }

//     const user = await User.findOne({ email });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     if (!process.env.JWT_SECRET) {
//       throw new Error("JWT_SECRET is not defined in environment variables");
//     }

//     const resetToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASSWORD,
//       },
//     });

//     const resetLink = `http://localhost:3000/reset-password/${resetToken}`;

//     await transporter.sendMail({
//       from: process.env.EMAIL_USER,
//       to: email,
//       subject: "Password Reset Request",
//       html: `<p>Click <a href="${resetLink}">here</a> to reset your password. This link is valid for 15 minutes.</p>`,
//     });

//     res.json({ message: "Password reset link sent to your email" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const resetPassword = async (req, res) => {
//   try {
//     const { token } = req.params;
//     const { newPassword } = req.body;

//     if (!newPassword) {
//       return res.status(400).json({ message: "New password is required" });
//     }
//     if (newPassword.length < 6) {
//       return res.status(400).json({ message: "Password must be at least 6 characters" });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     const user = await User.findById(decoded.id);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const hashedPassword = await bcrypt.hash(newPassword, 10);
//     user.password = hashedPassword;
//     await user.save();

//     res.json({ message: "Password reset successful" });
//   } catch (err) {
//     res.status(500).json({ message: "Invalid or expired token" });
//   }
// };
