import { Product } from "../model/product.model.js";

// Add New Product
export const addProduct = async (req, res) => {
  try {
    const { name, category, price, tag, stock, rating } = req.body;

    if (!name || !category || !price) {
      return res
        .status(400)
        .json({ message: "Name, category & price required !!" });
    }

    if (price <= 0) {
      return res.status(400).json({ message: "Price must be greater than 0" });
    }

    if (stock && stock < 0) {
      return res.status(400).json({ message: "Stock cannot be negative" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Image is required !!" });
    }

    const imagePath = `/uploads/${req.file.filename}`;

    const existing = await Product.findOne({ name, category });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Product with same name & category already exists !!" });
    }

    const product = await Product.create({
      name,
      category,
      price,
      tag,
      stock: stock || 0,
      image: imagePath,
      rating: rating || 0,
    });

    res.status(201).json({ message: "Product created !!", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get All Products with filters + sorting + pagination
// GET http://localhost:5000/api/products?page=1&limit=5&sortBy=priceDesc
export const getProducts = async (req, res) => {
  try {
    let { category, tag, search, minPrice, maxPrice, sortBy, page, limit } = req.query;
    let filter = {};

    if (category) filter.category = category;
    if (tag) filter.tag = tag;
    if (search) filter.name = { $regex: search, $options: "i" };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let sortOption = {};
    if (sortBy === "priceAsc") sortOption.price = 1;
    if (sortBy === "priceDesc") sortOption.price = -1;
    if (sortBy === "rating") sortOption.rating = -1;
    if (sortBy === "latest") sortOption.createdAt = -1;

    const pageNum = parseInt(page) || 1;
    const pageSize = parseInt(limit) || 10;
    const skip = (pageNum - 1) * pageSize;

    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(pageSize);

    const total = await Product.countDocuments(filter);

    res.status(200).json({
      total,
      page: pageNum,
      pages: Math.ceil(total / pageSize),
      products,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET http://localhost:5000/api/products?search=kurti

// Get Single Product by ID
// GET http://localhost:5000/api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found !!" });

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Product
// GET http://localhost:5000/api/products?category=Skirt&tag=sale&minPrice=500&maxPrice=2000
export const updateProduct = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    if (updateData.price && updateData.price <= 0) {
      return res.status(400).json({ message: "Price must be greater than 0" });
    }

    if (updateData.stock && updateData.stock < 0) {
      return res.status(400).json({ message: "Stock cannot be negative" });
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });

    if (!updated) return res.status(404).json({ message: "Product not found !!" });

    res.status(200).json({ message: "Product updated", product: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Product
export const deleteProduct = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ message: "Product not found !!" });

    res.status(200).json({ message: "Product deleted !!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
