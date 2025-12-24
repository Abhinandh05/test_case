import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { connectDB } from './config/database.js';
import userRoute from './user/user.route.js';
import courseRoute from "./course/course.route.js";
import lectureRoute from "./lecture/lecture.route.js";
import { swaggerUi, swaggerSpec } from "./config/swagger.js";
import { globalLimiter } from "./middleware/rateLimit.js";
import userFormRoutes from "./userForm/userForm.route.js";
import courseProgressRoute from "./courseProgress/courseProgress.route.js";
import enrollmentRoute from "./enrollment/enrollment.route.js";
import statsRoute from "./stats/stats.route.js";
import enquiryRoute from "./enquiry/enquiry.route.js";
import placementRoute from "./placement/placement.route.js";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";

dotenv.config();

// Environment Validation
const validateEnv = () => {
    const required = ["JWT_SECRET", "DB_NAME", "PORT"];
    const missing = required.filter(key => !process.env[key]);
    if (missing.length > 0) {
        console.error(`FATAL: Missing environment variables: ${missing.join(", ")}`);
        process.exit(1);
    }
};
validateEnv();

const app = express();
const PORT = process.env.PORT || 3000;


app.set("trust proxy", true);

// Middleware
app.use(helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(morgan("combined"));
app.use(compression()); // Compress all responses
app.use(express.json());
app.use(cookieParser());
app.use(globalLimiter);

// Configure CORS
const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(",")
    : ["http://localhost:3000", "http://localhost:3001", "http://localhost:5173", "http://127.0.0.1:3000"];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

// Health Check Endpoint for Load Balancer
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Database connection
await connectDB();

// Swagger route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));



// API Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/course", courseRoute);
app.use("/api/v1/video", lectureRoute);
app.use("/api/v1/form", userFormRoutes);
app.use("/api/v1/course-progress", courseProgressRoute);
app.use("/api/v1/enrollment", enrollmentRoute);
app.use("/api/v1/stats", statsRoute);
app.use("/api/v1/enquiry", enquiryRoute);
app.use("/api/v1/placement", placementRoute);


// Root route
app.get("/", (_, res) => {
    res.send("API is working and PostgreSQL Connected ✅");
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(`ERROR [${req.method} ${req.url}]:`, err.stack);

    // Don't leak stack traces in production
    const response = {
        success: false,
        message: err.message || "Internal Server Error",
    };

    if (process.env.NODE_ENV !== "production") {
        response.stack = err.stack;
    }

    res.status(err.status || 500).json(response);
});

// Handle unhandled rejections
process.on("unhandledRejection", (reason, promise) => {
    console.error("Unhandled Rejection at:", promise, "reason:", reason);
    // Application specific logging, throwing an error, or other logic here
});
