const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
        // console.log("Database:", mongoose.connection.name);
    }catch(err) {
        console.error("MongoDB connection failed: ", err.message);
    }
}

module.exports = connectDb;