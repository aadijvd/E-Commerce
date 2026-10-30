const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // check bearer token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "User is not authorized",
      });
    }


    // get token
    const token = authHeader.split(" ")[1];

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find authenticated user without password
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({
        message: "User is not authorized/User not Found",
      });
    }


    next();
  } catch (err) {
    console.error("Authentication Error:", err.message);
    return res.status(401).json({
      message: "User is not authorized",
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if(!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied. Admin only.",
      });
    }

    next();
  };
};

module.exports = {authenticate, authorize};