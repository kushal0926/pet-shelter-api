import express from "express";
import cors from "cors";
import { createHealthRouter } from "./routes/health.js";
import queryRoutes from "./routes/pets.routes.js";
const errorHandler = (error, req, res) => {
    console.log(error);
    res.status(500).json({
        status: false,
        message: error.message || "internal server error",
    });
};
let server = null;
export const createServer = () => {
    if (server)
        return server;
    server = express();
    // middleware setup
    server.use(express.json());
    server.use(cors());
    server.use(express.urlencoded({ extended: true }));
    server.use("/", createHealthRouter());
    server.use("/pets", queryRoutes);
    server.use((req, res) => {
        res.status(404).json({ message: "endpoint not found" });
    });
    server.use((req, res, next) => {
        next(new Error("Not found"));
    });
    server.use(errorHandler);
    return server;
};
