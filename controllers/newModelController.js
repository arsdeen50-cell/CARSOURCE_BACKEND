import NewModel from "../models/NewModel.js";

/* ---------- GET ALL ---------- */
export const getNewModels = async (req, res) => {
  try {
    const items = await NewModel.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error("Get models error:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ---------- CREATE ---------- */
export const createNewModel = async (req, res) => {
  try {
    const data = { ...req.body };

    console.log("CREATE FILE:", req.file);
    console.log("CREATE BODY:", req.body);

    if (req.file) {
      data.image = `/uploads/${req.file.filename}`;
    }

    const created = await NewModel.create(data);

    res.status(201).json(created);
  } catch (err) {
    console.error("Create new model error:", err);
    res.status(400).json({ message: err.message });
  }
};

/* ---------- UPDATE ---------- */
export const updateNewModel = async (req, res) => {
  try {
    const data = { ...req.body };

    console.log("UPDATE PARAM:", req.params.id);
    console.log("UPDATE FILE:", req.file);

    if (req.file) {
      data.image = `/uploads/${req.file.filename}`;
    }

    const updated = await NewModel.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("Update new model error:", err);
    res.status(400).json({ message: err.message });
  }
};

/* ---------- DELETE ---------- */
export const deleteNewModel = async (req, res) => {
  try {
    console.log("DELETE PARAM:", req.params.id);

    const deleted = await NewModel.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete model error:", err);
    res.status(500).json({ message: err.message });
  }
};
