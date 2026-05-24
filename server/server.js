
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import sensorRoutes from "./routes/sensorRoutes.js";
import { swaggerOptions } from "./docs/swagger.js";

dotenv.config();

const app = express();

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// ============== Middleware ==============
app.use(cors());
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

// ============== Test Route ==============
app.get("/", (req, res) => {
    res.send("API is running");
});

// ============== API Documentation Route ==============
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
        customCss: ".swagger-ui { --topbar-bg: #2c3e50; }",
        customSiteTitle: "Habit Mood API Documentation",
    })
);

// ============== Routes ==============
app.use("/api/user", userRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/sensor", sensorRoutes);

// ============== 404 Handler ==============
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

// ============== Global Error Handler ==============
app.use((err, req, res, next) => {
    console.error(err);

    const status = err.status || err.http_code || 500;

    res.status(status).json({
        message: err.message || "Server Error",
    });
});

const PORT = process.env.PORT || 5000;

// ============== Start Server ==============
const start = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

start();