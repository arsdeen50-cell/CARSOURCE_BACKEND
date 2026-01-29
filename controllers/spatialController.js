import Spatial from "../models/Spatial.js";

/* ================= GET ALL ================= */

export const getSpatialItems = async (req, res) => {
  try {
    const items = await Spatial.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error("Get spatial error:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= GET ONE ================= */

export const getSpatialById = async (req, res) => {
  try {
    const item = await Spatial.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(item);
  } catch (err) {
    console.error("Get spatial by id error:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= CREATE ================= */

export const createSpatial = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const payload = {
      tag: req.body.tag,
      title: req.body.title,
      shortLine: req.body.shortLine,
    };

    if (req.file) {
      payload.image = `/uploads/${req.file.filename}`;
    } else {
      return res.status(400).json({ message: "Image file missing" });
    }

    console.log("PAYLOAD TO SAVE:", payload);

    const created = await Spatial.create(payload);

    console.log("CREATED:", created);

    return res.status(201).json(created);   // 👈 THIS LINE IS CRITICAL
  } catch (err) {
    console.error("Create spatial error:", err);
    return res.status(400).json({
      message: err.message || "Create failed",
    });
  }
};


/* ================= UPDATE ================= */

export const updateSpatial = async (req, res) => {
  try {
    const data = {
      tag: req.body.tag,
      title: req.body.title,
      shortLine: req.body.shortLine,
    };

    if (req.file) {
      data.image = `/uploads/${req.file.filename}`;
    }

    const updated = await Spatial.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("Update spatial error:", err);
    res.status(400).json({ message: err.message });
  }
};

/* ================= DELETE ================= */

export const deleteSpatial = async (req, res) => {
  try {
    const deleted = await Spatial.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete spatial error:", err);
    res.status(500).json({ message: err.message });
  }
};
