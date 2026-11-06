const Product = require("../models/Product");
const { generateProductDescription } = require("../services/geminiService");

const getProducts = async (req, res) => {
  try {
    // getting vals from url
    const keyword = req.query.keyword?.trim() || "";
    const category = req.query.category?.trim() || "";
    const requestedPage = Number.parseInt(req.query.page, 10);
    const requestedLimit = Number.parseInt(req.query.limit, 10);

    // make sure the page/limit number is valid
    const page =
      Number.isNaN(requestedPage) || requestedPage < 1 ? 1 : requestedPage;
    const limit =
      Number.isNaN(requestedLimit) || requestedLimit < 1
        ? 1
        : Math.min(requestedLimit, 100); // restrict limit to 100 products

    const filter = {};

    if (keyword) {
      filter.name = { $regex: keyword, $options: "i" }; // i for case-insensitive
    }
    if (category) {
      filter.category = category;
    }

    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(totalProducts / limit));
    const currentPage = Math.min(page, totalPages);

    const products = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * limit)
      .limit(limit)
      .lean(); // lean() for better performance when you don't need Mongoose documents

    // categories comes from all existing products not from current page
    const categories = await Product.distinct("category");

    res.json({
      products,
      currentPage,
      totalPages,
      totalProducts,
      categories,
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({
      message: "Could not fetch products",
    });
  }
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).lean(); // lean for better performance

  if (!product) {
    res.status(404).json({
      message: "No product found",
    });
  }

  res.status(200).json(product);
};

// admin control
const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, image, stock } = req.body;
    if (
      !name ||
      !description ||
      price === undefined ||
      !category ||
      !image ||
      stock === undefined
    ) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const numericPrice = Number(price);
    const numericStock = Number(stock);

    if (
      !Number.isFinite(numericPrice) ||
      numericPrice < 0 ||
      !Number.isInteger(numericStock) ||
      numericStock < 0
    ) {
      return res
        .status(400)
        .json({ message: "Please put a valid price or stock" });
    }

    const product = await Product.create({
      name,
      description,
      price: numericPrice,
      category,
      image,
      stock: numericStock,
    });

    res.status(201).json(product);
  } catch (err) {
    console.error("server side error ", err);

    res.status(500).json({ message: "could not create product" });
  }
};

const updateProduct = async (req, res) => {
  try {
    // fetch document
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "product not found",
      });
    }

    // modified document
    product.name = req.body.name ?? product.name;
    product.decription = req.body.decription ?? product.decription;
    product.price = req.body.price ?? product.price;
    product.category = req.body.category ?? product.category;
    product.image = req.body.image ?? product.image;
    product.stock = req.body.stock ?? product.stock;

    // save document
    const updatedProduct = await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (err) {
    res.status(500).json({
      message: "my server error",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        message: "product not found",
      });
    }

    await Product.deleteOne();
    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "my server error",
    });
  }
};

const generateDescription = async (req, res) => {
  try {
    const { name, category, price } = req.body;
    if (!name?.trim() || !category?.trim()) {
      return res.status(400).json({ message: "Please provide name, category" });
    }
    const numericPrice = Number(price);
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ message: "Please provide a valid price" });
    }

    const description = await generateProductDescription({
      name: name.trim(),
      category: category.trim(),
      price: numericPrice,
    });
    res.status(200).json({ description });
  } catch (err) {
    console.error("Error generating description:", err);
    res.status(500).json({ message: "Failed to generate product description" });
  }
};
module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  generateDescription,
};
