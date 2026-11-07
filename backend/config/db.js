const mongoose = require("mongoose");

let connectionPromise;

const connectDb = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGO_URI)
            .then(({ connection }) => {
                console.log("MongoDB Connected");
                connectionPromise = null;
                return connection;
            })
            .catch((err) => {
                connectionPromise = null;
                console.error("MongoDB connection failed:", err.message);
                throw err;
            });
    }

    return connectionPromise;
};

module.exports = connectDb;
