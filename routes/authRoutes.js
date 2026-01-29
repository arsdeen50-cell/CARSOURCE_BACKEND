import express from "express";
import {
  register,
  login,
  getAllUsers,
  deleteUserByAdmin,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// PUBLIC ADMIN ROUTES (JWT REMOVED)
router.get("/customers", getAllUsers);
router.delete("/customers/:id", deleteUserByAdmin);

export default router;
