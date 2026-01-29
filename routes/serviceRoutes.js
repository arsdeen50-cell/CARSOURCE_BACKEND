import express from "express";

import {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
} from "../controllers/serviceController.js";

// 🔥 CORRECT upload config for services
import { serviceUpload } from "../config/serviceUpload.js";

const router = express.Router();

/* ---------- ROUTES ---------- */

router.get("/", getServices);

router.get("/:id", getServiceById);

// CREATE with multiple images
router.post("/", serviceUpload.array("images", 10), createService);

// UPDATE with multiple images
router.put("/:id", serviceUpload.array("images", 10), updateService);

// DELETE
router.delete("/:id", deleteService);

export default router;
