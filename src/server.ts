import express from "express";
import type { Express, Request, Response } from "express";
import { pets } from "./data/pets.js";
import type { Pet } from "./data/pets.js";
import cors from "cors";
import { createHealthRouter } from "./routes/health.js";
import queryRoutes from "./routes/pets.routes.js";

const errorHandler = (error: Error, req: Request, res: Response) => {
  console.log(error);

  res.status(500).json({
    status: false,
    message: error.message || "internal server error",
  });
};

let server: Express | null = null;

export const createServer = (): Express => {
  if (server) return server;

  server = express();

  // middleware setup
  server.use(express.json());
  server.use(cors());
  server.use(express.urlencoded({ extended: true }));

  server.use("/", createHealthRouter());
  server.use("/pets", queryRoutes);

  server.use((req: Request, res: Response<{ message: string }>): void => {
    res.status(404).json({ message: "endpoint not found" });
  });

  server.use((req, res, next) => {
    next(new Error("Not found"));
  });

  server.use(errorHandler);

  return server;
};
