import mongoose from "mongoose";

const DesignSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      default: "New Project",
    },
    public: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    generations: [
      {
        baseImage: {
          type: String,
          required: true,
        },
        setId: {
          type: String,
          required: true,
        },
        generatedImage: {
          type: String,
          required: true,
        },

        tokenCost: {
          type: Number,
          default: 0,
        },

        style: {
          type: String,
          default: "",
        },

        prompt: {
          type: String,
          default: "",
        },

        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.DesignRoom ||
  mongoose.model("DesignRoom", DesignSchema);
