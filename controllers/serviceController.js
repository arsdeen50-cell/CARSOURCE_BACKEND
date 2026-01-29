import Service from "../models/Service.js";

/* ---------- GET ALL ---------- */
export const getServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ---------- GET ONE ---------- */
export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service)
      return res.status(404).json({ message: "Service not found" });

    res.json(service);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ---------- CREATE ---------- */
export const createService = async (req, res) => {
  try {
    const data = { ...req.body };

    if (req.files?.length) {
      data.images = req.files.map((f) => `/uploads/services/${f.filename}`);
    }

    const service = await Service.create(data);

    res.status(201).json(service);
  } catch (err) {
    console.error("Create service error:", err);
    res.status(400).json({ message: err.message });
  }
};

/* ---------- UPDATE ---------- */
export const updateService = async (req, res) => {
  try {
    const data = { ...req.body };

    let existingImages = [];

    if (req.body.existingImages) {
      existingImages = Array.isArray(req.body.existingImages)
        ? req.body.existingImages
        : [req.body.existingImages];
    }

    if (req.files?.length) {
      const newImages = req.files.map(
        (f) => `/uploads/services/${f.filename}`
      );

      data.images = [...existingImages, ...newImages];
    } else {
      data.images = existingImages;
    }

    const updated = await Service.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );

    if (!updated)
      return res.status(404).json({ message: "Service not found" });

    res.json(updated);
  } catch (err) {
    console.error("Update service error:", err);
    res.status(400).json({ message: err.message });
  }
};

/* ---------- DELETE ---------- */
export const deleteService = async (req, res) => {
  try {
    const deleted = await Service.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({ message: "Service not found" });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
