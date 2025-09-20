import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    rating:{
        type:Number,
        min:0,
        max:5,
        default:0
    },
    tag:{
        type:String,
        enum:["new","sale","out of stock"],
        default:null
    },
      image: { 
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0
    }
},{timestamps:true});

export const Product =mongoose.model("Product",ProductSchema);