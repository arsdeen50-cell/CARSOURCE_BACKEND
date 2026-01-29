import mongoose from "mongoose";

const newModelSchema = new mongoose.Schema(
  {
    brandName: {
      type: String,
      required: true,
    },

    modelName: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    speed: {
      type: String,
      required: true,
    },

    system: {
      type: String,
      required: true,
    },

    acceleration: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("NewModel", newModelSchema);
