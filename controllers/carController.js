import Car from "../models/Car.js";

// ---------------- GET ALL ----------------
export const getCars = async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    console.error("Get cars error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ---------------- GET ONE ----------------
export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) return res.status(404).json({ message: "Car not found" });

    res.json(car);
  } catch (err) {
    console.error("Get car error:", err);
    res.status(500).json({ message: err.message });
  }
};

const fileToPath = (file) => `/uploads/${file.filename}`;

// ---------------- CREATE ----------------
export const createCar = async (req, res) => {
  try {
    const data = { ...req.body };

    console.log("CREATE FILES:", req.files); // 👈 DEBUG

    const uploaded = req.files?.map(fileToPath) || [];

    if (!uploaded.length) {
      console.warn("NO FILES RECEIVED");
    }

    data.images = uploaded;
    data.image = uploaded[0] || "";

    // TAGS
    if (typeof data.tags === "string") {
      data.tags = data.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    }

    const car = await Car.create(data);

    res.status(201).json(car);
  } catch (err) {
    console.error("Create car error:", err);
    res.status(400).json({ message: err.message });
  }
};

// ---------------- UPDATE ----------------
export const updateCar = async (req, res) => {
  try {
    const data = { ...req.body };

    console.log("UPDATE FILES:", req.files); // 👈 DEBUG

    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: "Car not found" });

    let images = Array.isArray(car.images) ? [...car.images] : [];

    // KEEP EXISTING
    if (req.body.existingImages) {
      images = Array.isArray(req.body.existingImages)
        ? req.body.existingImages
        : [req.body.existingImages];
    }

    // ADD NEW
    if (req.files?.length) {
      images.push(...req.files.map(fileToPath));
    }

    data.images = images;
    data.image = images[0] || "";

    // TAGS
    if (typeof data.tags === "string") {
      data.tags = data.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    }

    const updated = await Car.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

    res.json(updated);
  } catch (err) {
    console.error("Update car error:", err);
    res.status(400).json({ message: err.message });
  }
};

// ---------------- DELETE ----------------
export const deleteCar = async (req, res) => {
  try {
    const deleted = await Car.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ message: "Car not found" });

    res.json({ message: "Car deleted successfully" });
  } catch (err) {
    console.error("Delete car error:", err);
    res.status(500).json({ message: err.message });
  }
};
