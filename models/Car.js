import mongoose from "mongoose";

const carSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: String,

    brand: { type: String, required: true },
    model: String,
    year: String,
    variant: String,

    price: { type: String, required: true },
    exShowroomPrice: String,
    onRoadPrice: String,

    engine: String,
    power: String,
    torque: String,
    topSpeed: String,
    acceleration: String,

    transmission: String,
    drivetrain: String,

    fuelType: String,
    mileage: String,
    fuelTankCapacity: String,

    length: String,
    width: String,
    height: String,
    wheelbase: String,
    kerbWeight: String,
    bootSpace: String,
    seatingCapacity: String,

    exteriorColor: String,
    interiorColor: String,

    safetyFeatures: String,
    comfortFeatures: String,
    entertainmentFeatures: String,

    availability: String,
    deliveryTime: String,

    // ✅ FIX: controllers + frontend use `images`
    images: { type: [String], default: [] },

    // optional legacy fields (keep if you already used them somewhere)
    image: String,
    galleryImages: [String],

    videoUrl: String,

    description: String,
    highlights: String,
    warranty: String,

    tags: [String],
  },
  { timestamps: true }
);

export default mongoose.model("Car", carSchema);
