const notFound = (req, res, next) => {
    const error = new Error("Route not found");
    error.statusCode = 404;
    next(error);
};

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    let statusCode = err.statusCode || err.status || 500;
    let message = err.message;

    if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Validation failed";
    }

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID";
    }

    if (err.code === 11000) {
        statusCode = 409;
        message = "Duplicate data";
    }

    if (err.type === "entity.parse.failed") {
        statusCode = 400;
        message = "Invalid JSON format";
    }

    if (statusCode >= 500) {
        console.error(err);
        message = "Internal server error";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = {
    notFound,
    errorHandler
};