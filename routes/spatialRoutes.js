import express from "express";

import {
  getSpatialItems,
  getSpatialById,
  createSpatial,
  updateSpatial,
  deleteSpatial,
} from "../controllers/spatialController.js";

import { upload } from "../config/upload.js";

const router = express.Router();

router.get("/", getSpatialItems);
router.get("/:id", getSpatialById);

router.post("/", upload.single("image"), createSpatial);

router.put("/:id", upload.single("image"), updateSpatial);

router.delete("/:id", deleteSpatial);

export default router;
