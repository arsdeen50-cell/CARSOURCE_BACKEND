import Technical from "../models/Technical.js";

/* ---------- GET ALL ---------- */
export const getTechnicalItems = async (req, res) => {
  try {
    const items = await Technical.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error("Get technical error:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ---------- GET ONE ---------- */
export const getTechnicalById = async (req, res) => {
  try {
    const item = await Technical.findById(req.params.id);

    if (!item)
      return res.status(404).json({ message: "Item not found" });

    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ---------- CREATE ---------- */
export const createTechnical = async (req, res) => {
  try {
    const data = { ...req.body };

    // 🔥 MULTI FILE SUPPORT
    if (req.files?.length) {
      data.images = req.files.map((file) => `/uploads/${file.filename}`);
    }

    const created = await Technical.create(data);

    res.status(201).json(created);
  } catch (err) {
    console.error("Create technical error:", err);
    res.status(400).json({ message: err.message });
  }
};

/* ---------- UPDATE ---------- */
export const updateTechnical = async (req, res) => {
  try {
    const data = { ...req.body };

    // 🔥 MULTI FILE SUPPORT
    if (req.files?.length) {
      data.images = req.files.map((file) => `/uploads/${file.filename}`);
    }

    const updated = await Technical.findByIdAndUpdate(
      req.params.id,
      data,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updated)
      return res.status(404).json({ message: "Item not found" });

    res.json(updated);
  } catch (err) {
    console.error("Update technical error:", err);
    res.status(400).json({ message: err.message });
  }
};

/* ---------- DELETE ---------- */
export const deleteTechnical = async (req, res) => {
  try {
    const deleted = await Technical.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({ message: "Item not found" });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete technical error:", err);
    res.status(500).json({ message: err.message });
  }
};
