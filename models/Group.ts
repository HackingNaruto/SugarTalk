import mongoose from "mongoose"

const groupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        tag: {
          type: String,
          enum: ["Admin", "Manager", "User"],
          default: "User",
        },
      },
    ],
    events: [
      {
        title: String,
        description: String,
        dateTime: Date,
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    avatar: {
      type: String,
      default: "https://via.placeholder.com/150?text=Group",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.models.Group || mongoose.model("Group", groupSchema)
