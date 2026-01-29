import bcrypt from "bcryptjs";
import User from "../models/User.js";

const safeUser = (user) => ({
  _id: user._id,
  fullName: user.fullName,
  email: user.email,
  role: user.role,
  phone: user.phone || "N/A",
  city: user.city || "N/A",
  createdAt: user.createdAt,
  status: user.role === "admin" ? "VIP" : "Active",
});

/* -------- REGISTER -------- */

export const register = async (req, res) => {
  try {
    const { fullName, email, password, phone, city } = req.body;

    const exists = await User.findOne({
      email: email.toLowerCase(),
    });

    if (exists) {
      return res.status(409).json({ message: "Email exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email: email.toLowerCase(),
      passwordHash,
      phone,
      city,
    });

    res.status(201).json({
      user: safeUser(user),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* -------- LOGIN -------- */

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);

    if (!ok) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      user: safeUser(user),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* -------- GET ALL USERS -------- */

export const getAllUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users.map(safeUser));
};

/* -------- ADMIN DELETE -------- */

export const deleteUserByAdmin = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) return res.status(404).json({ message: "Not found" });

  await user.deleteOne();

  res.json({ message: "Deleted" });
};
