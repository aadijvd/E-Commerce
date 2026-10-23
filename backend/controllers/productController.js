const Product = require("../models/Product");

const getProducts = async (req, res) => {
  try {
    const prodcuts = await Product.find();

    res.status(200).json(prodcuts);
  } catch (err) {
    res.status(500).json({
      message: "my server error",
    });
  }
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404).json({
      message: "No product found",
    });
  }

  res.status(200).json(product);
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

module.exports = {
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
