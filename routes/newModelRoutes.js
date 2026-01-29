import express from "express";
import {
  getNewModels,
  createNewModel,
  updateNewModel,
  deleteNewModel,
} from "../controllers/newModelController.js";

import { upload } from "../config/upload.js";

const router = express.Router();

router.get("/", getNewModels);
router.post("/", upload.single("image"), createNewModel);
router.put("/:id", upload.single("image"), updateNewModel);
router.delete("/:id", deleteNewModel);

export default router;
