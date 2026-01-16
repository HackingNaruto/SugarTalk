import mongoose from "mongoose"

const statusSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    contentUrl: {
      type: String,
      required: true,
    },
    contentType: {
      type: String,
      enum: ["image", "video"],
      default: "image",
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 86400, // TTL: 24 hours in seconds
    },
  },
  { timestamps: true },
)

export default mongoose.models.Status || mongoose.model("Status", statusSchema)
