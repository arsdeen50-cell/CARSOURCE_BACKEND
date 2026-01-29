import express from "express";
import {
  submitContactForm,
  getAllMessages,
  deleteMessage,
} from "../controllers/contactController.js";

const router = express.Router();

// PUBLIC
router.post("/", submitContactForm);

// ADMIN (currently public too)
router.get("/", getAllMessages);
router.delete("/:id", deleteMessage);

export default router;
