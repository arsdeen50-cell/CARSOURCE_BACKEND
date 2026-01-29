import express from "express";
import {
  getTechnicalItems,
  getTechnicalById,
  createTechnical,
  updateTechnical,
  deleteTechnical,
} from "../controllers/technicalController.js";

import { upload } from "../config/upload.js";

const router = express.Router();

router.get("/", getTechnicalItems);
router.get("/:id", getTechnicalById);

router.post("/", upload.array("images", 10), createTechnical);
router.put("/:id", upload.array("images", 10), updateTechnical);


router.delete("/:id", deleteTechnical);

export default router;
