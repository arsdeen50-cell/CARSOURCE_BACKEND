import mongoose from "mongoose";

const spatialSchema = new mongoose.Schema(
  {
    tag: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    shortLine: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Spatial", spatialSchema);
