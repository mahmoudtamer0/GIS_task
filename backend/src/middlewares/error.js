

const globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    if (err.isOperational || statusCode < 500) {
        return res.status(statusCode).json({
            status: err.status || "fail",
            message: err.message,
        });
    }

    console.error("Unexpected error:", err);

    return res.status(500).json({
        status: "error",
        message:
            process.env.NODE_ENV === "development"
                ? err.message
                : "Something went wrong",
    });
};

export default globalErrorHandler;