import { Router } from "express";

import {
  getApplications,
  createApplication,
} from "../controllers/application.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get("/", authMiddleware, getApplications);

router.post("/", authMiddleware, createApplication);

export default router;
