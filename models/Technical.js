import mongoose from "mongoose";

const technicalSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    description: { type: String, required: true },

    images: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Technical", technicalSchema);
