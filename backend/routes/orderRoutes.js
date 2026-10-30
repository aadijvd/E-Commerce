const express = require("express");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const { createOrder, getOrders, getAllOrders, updateOrderStatus } = require("../controllers/orderController");

const router = express.Router();


router.post("/", authenticate, createOrder);
router.get("/", authenticate, getOrders);


router.get("/all-orders", authenticate, authorize("admin"), getAllOrders);
router.put("/:id/status", authenticate, authorize("admin"), updateOrderStatus);

module.exports = router;