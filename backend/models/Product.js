const mongoose = require("mongoose");


const productSchema = mongoose.Schema(
  {
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
        type: String,
        default: "",
        trim: true,
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 0,
    },
  },
  {
    timestamps: true,
  },
);


const Product = mongoose.model("Product", productSchema)
module.exports = Product;
