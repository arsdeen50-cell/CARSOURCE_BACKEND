import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    subtitle: String,

    price: {
      type: String,
      required: true,
    },

    duration: String,

    description: String,

    includes: String,

    images: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
