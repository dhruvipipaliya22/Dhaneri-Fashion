import mongoose from "mongoose";

const TrendingSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    category:{
        type:String,
        enum:["Hot Trend","Best Seller","Feature"],
        required:true
    },
    image:{
        type:String,
        required:true
    },
    price :{
        type:Number,
        required:true
    },
    rating:{
        type:String,
        min:0,
        max:5,
        default:0
    }
},{timestamps:true});

export const Trending = mongoose.model("Trending",TrendingSchema); 