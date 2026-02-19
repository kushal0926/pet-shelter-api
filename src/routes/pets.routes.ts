import { Router, Request, Response } from "express";
import { getPets, getPetsById } from "../controllers/pets.controllers.js";
import { validateNumericId } from "../middleware/pets.middleware.js";

const queryRoutes = Router();

queryRoutes.get("/", getPets);

queryRoutes.get("/:id", validateNumericId, getPetsById);

export default queryRoutes;
