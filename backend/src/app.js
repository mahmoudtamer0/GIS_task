import dotenv from "dotenv"
dotenv.config()
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import featureRoutes from "./routes/feature.router.js"
import globalErrorHandler from "./middlewares/error.js";

const app = express();
app.set("trust proxy", 1);

app.use(cors());
app.use(express.json());
app.use(helmet());

const apiLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 100,
    message: { status: "fail", message: "Too many requests, try again later." },
    standardHeaders: true,
    legacyHeaders: false,
});


app.use(apiLimiter)
app.use("/api/v1/features", featureRoutes);
app.use('/api/v1', (req, res) => {
    res.status(404).json({ status: "fail", message: "Route not found" });
});

app.use(globalErrorHandler);


export default app;