import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import ConnectDB from "./db/db.js";
import userRouter from "./router/auth.router.js";
import ProductRouter from "./router/product.router.js";
import TrendingRouter from "./router/trending.router.js";

dotenv.config({
    path:"./.env",
    quiet:true
});

ConnectDB();

const app=express();
console.log("jwt_secret:",process.env.JWT_SECRET);

app.use(express.json());
app.use(cors());

app.use("/uploads", express.static("uploads"));

app.use("/api/auth",userRouter);
app.use("/api/products",ProductRouter);
app.use("/api/trending",TrendingRouter);

app.use("/",(req,res)=>{
    res.send("Welcome to api page !!");
});

app.listen(process.env.PORT,(err)=>{
    !err ? console.log(`server started on port ${process.env.PORT}`) : null;
});