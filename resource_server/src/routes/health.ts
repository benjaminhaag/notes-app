import { Router } from "express";
import { HealthService } from "../services/health.js";
import { HealthController } from "../controller/health.js";

export const healthRouter = Router();

const healthService = new HealthService();
const healthController = new HealthController(healthService);

healthRouter.get("/", healthController.getHealth);