import express from "express";
import {
  createProject,
  getProjects,
  deleteProject,
  updateProject,
} from "../controllers/projectController.js";

import { verifyToken, requireRole } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getProjects);

router.post(
  "/",
  verifyToken,
  requireRole(["admin"]),
  upload.single("image"),
  createProject
);

router.put(
  "/:id",
  verifyToken,
  requireRole(["admin"]),
  upload.single("image"),
  updateProject
);

router.delete(
  "/:id",
  verifyToken,
  requireRole(["admin"]),
  deleteProject
);

export default router;