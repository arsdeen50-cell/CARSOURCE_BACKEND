import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";

import carRoutes from "./routes/carRoutes.js";
import technicalRoutes from "./routes/technicalRoutes.js";
import spatialRoutes from "./routes/spatialRoutes.js";
import newModelRoutes from "./routes/newModelRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js"; // add when ready
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();
connectDB();

const app = express();

/* ---------------- PATH FIX FOR ES MODULE ---------------- */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ---------------- MIDDLEWARE ---------------- */

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- STATIC UPLOADS ---------------- */

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* ---------------- ROUTES ---------------- */

app.use("/api/cars", carRoutes);
app.use("/api/technical", technicalRoutes);
app.use("/api/spatial", spatialRoutes);
app.use("/api/new-models", newModelRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);

/* ---------------- SERVER ---------------- */

const PORT = process.env.PORT || 5010;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
