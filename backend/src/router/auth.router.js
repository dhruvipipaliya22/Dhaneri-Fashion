import express from "express"
import { login, signup } from "../controller/auth.controller.js";
// import { authenticate } from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/signup",signup);
userRouter.post("/login",login);
// userRouter.post("/forgot-password", forgotPassword);
// userRouter.post("/reset-password/:token", resetPassword);

// userRouter.get("/me", authenticate, (req, res) => {
//   res.json({ message: "Authenticated user info", user: req.user });
// });

export default userRouter;