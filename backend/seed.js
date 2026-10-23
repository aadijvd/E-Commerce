// seeder with the DNS workaround
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);


require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const products = require("./data/products");

const seedProducts = async () => {
    try {

        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env file");
        }
        
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Db connected for seeder");

        // remove old products
        await Product.deleteMany();
        console.log("products deleted");

        // insert sample products
        await Product.insertMany(products);
        console.log("seeder added successfully");

        await mongoose.connection.close();
    }catch(err) {
        console.error("Error inserting initial products: ", err.message);

        await mongoose.connection.close();
        process.exit(1);
    }
};



seedProducts();