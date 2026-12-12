
import { } from "express";

class ApiError extends Error {
    statusCode;
    status;
    isOperational;

    constructor (statusCode, message) {
        super(message);

        this.statusCode = statusCode;
        this.status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

export default ApiError;