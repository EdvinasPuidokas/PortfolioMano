import express from "express";
import {
  createComment,
  getComments,
  getAllComments,
  deleteComment,
} from "../controllers/commentController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllComments);
router.get("/:projectId", getComments);
router.post("/", verifyToken, createComment);
router.delete("/:id", verifyToken, deleteComment);

export default router;