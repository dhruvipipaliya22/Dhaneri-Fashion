import { Trending } from "../model/trending.model.js";

export const addTrending = async(req,res)=>{
    try{
        const {name,category,image,price,rating}=req.body;
        if(!name || !category || !image || !price){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            });
        }
        const product=new Trending({name,category,image,price,rating});
        await product.save();
        res.status(201).json({success:true,product});
    }catch(err){
        res.status(500).json({success:false,message:err.message});
    }
};

export const getAllTrending = async (req,res)=>{
    try{
        const products=await Trending.find();
        res.json({success:true,products});
    }catch(err){
        res.status(500).json({success:false,message:err.message});
    }
}

export const getTrendingByCategory = async(req,res)=>{
    try{
        const {category} = req.params;
        const products=await Trending.find({category});
        if(!products.length){
            return res.status(404).json({
                success:false,
                message:`No Products found in ${category}`
            });
        }
        res.json({success:true,products});
    }catch(err){
        res.status(500).json({success:false,message:err.message});
    }
};

export const deleteTrending = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Trending.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      message: "Product deleted successfully",
      deletedProduct,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};