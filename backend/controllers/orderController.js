const Order = require("../models/Order");
const Product = require("../models/Product");

const createOrder = async (req, res, next) => {

    try {
        const { orderItems, shippingAddress, paymentMethod } = req.body;

        if(!orderItems || orderItems.length === 0) {
            return res.status(400).json({ message: "Your cart is empty" });
        }

        if(
            !shippingAddress ||
            !shippingAddress.fullName ||
            !shippingAddress.address ||
            !shippingAddress.postalCode ||
            !shippingAddress.country
        ) {
            return res.status(400).json({ message: "Please provide complete shipping address" });
        }

        const preparedOrderItems = [];
        let itemsPrice = 0;

        //use product data from db. Do not trust price send by the browser.
        for(const item of orderItems) {
            const quantity = Number(item.quantity);

            if(!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    message: "Each item must have valid quantity",
                });
            }

            const product = await Product.findById(item.product);

            if(!product) {
                return res.status(404).json({
                    message: "Product in your cart no longer exist",
                });
            }

            preparedOrderItems.push({
                product: product._id,
                name: product.name,
                image: product.image,
                price: product.price,
                quantity,
            });

            itemsPrice += product.price * quantity;
        }

        const order = await Order.create({
            user: req.user._id, // from auth
            orderItems: preparedOrderItems,
            shippingAddress,
            paymentMethod: paymentMethod || "Cash On Delivery",
            itemsPrice,
            totalPrice: itemsPrice,
            orderStatus: "pending",
        });

        res.status(201).json({
            message: "Order created",
            order,
        })
    }catch(err) {
        next(err);
    }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
        createdAt: -1, //latest order first
    });

    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({
      message: "my server error",
    });
  }
};


// admin
const getAllOrders = async (req, res) => {
    try{
        const orders = await Order.find({})
        .populate("user", "name email")
        .sort({ createdAt: -1 });
        res.status(200).json(orders);
    }catch(err){
        console.error("server error: ", err);
        res.status(500).json({ message: "my server error" });
    }
};

const updateOrderStatus = async (req, res) => {
    try{
        const allowedStatus = ["Pending", "Processing", "Shipped", "Delivered"];
        const { status } = req.body;

        // validation
        if(!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "please select a valid order status",
            });
        }

        const order = await Order.findById(req.params.id);
        if(!order) {
            return res.status(404).json({
                message: "Order not found",
            });
        }

        order.orderStatus = status;
        const updateOrder = await order.save();

        return res.json(updateOrder);


    }catch(err) {
        console.error("server error: ", err);
        res.status(500).json({
            message: "my server error",
        });
    }
}

module.exports = { createOrder, getOrders, getAllOrders, updateOrderStatus };