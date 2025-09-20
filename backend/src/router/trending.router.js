import express from "express";
import { addTrending, deleteTrending, getAllTrending, getTrendingByCategory } from "../controller/trending.controller.js";

const TrendingRouter = express.Router();

TrendingRouter.post("/",addTrending);
TrendingRouter.get("/",getAllTrending);
TrendingRouter.get("/category/:category",getTrendingByCategory);
TrendingRouter.delete("/:id",deleteTrending);

export default TrendingRouter