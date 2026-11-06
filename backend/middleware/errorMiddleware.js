const notFound = (req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);

    res.status(404);
    next(error);
};

const errorHandler = (err, req, res, next) => {
    let statusCode = res.statusCode == 200 ? 500 : res.statusCode;
    let message = err.message || "My Server Error";


    // Invalid mongodb object id
    if(err.name === "CastError" && err.kind === "ObjectId") {
        statusCode = 404;
        message = "resourse not found";
    }

    // duplicate mongodb value
    if(err.code === "11000") {
        statusCode = 400;
        const field = Object.keys(err.KeyValue || {}[0]);
        message = field ? `${field} already exists` : "Duplicate Value";
    }


    // mongoose validation error
    if(err.name === "ValidationError") {
        statusCode = 400;
        message = Object.value(err.errors)
        .map((item) => item.message)
        .join(", ");
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
};


module.exports = { notFound, errorHandler }

