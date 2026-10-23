const express = require("express");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const { getProducts, getProductById, updateProduct, deleteProduct } = require("../controllers/productController");

const router = express.Router();


router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", authenticate, authorize("admin"), updateProduct);
router.delete("/:id", authenticate, authorize("admin"), deleteProduct);

module.exports = router;