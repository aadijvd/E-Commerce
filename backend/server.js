require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

const defaultCorsOrigins = [
  "https://e-commerce-aadijvd-3461.vercel.app",
  "https://e-commerce-grpo89bqj-aadijvd-3461.vercel.app",
];
const configuredCorsOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);
const corsOrigins = [...new Set([...defaultCorsOrigins, ...configuredCorsOrigins])];

const corsOptions = {
  origin: corsOrigins,
};

app.use(cors(corsOptions));
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "site is running..." });
});

app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch {
    res.status(503).json({ message: "Database unavailable" });
  }
});

app.use("/api/users", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// registered these after api end points
app.use(notFound);
app.use(errorHandler);


if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

// vercel uses this export for serverless deployment
module.exports = app;