import mongoose from "mongoose"

const groupMessageSchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: String,
    mediaUrl: String,
    mediaType: {
      type: String,
      enum: ["image", "document", null],
      default: null,
    },
    isEdited: {
      type: Boolean,
      default: false,
    },
    editedAt: Date,
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

export default mongoose.models.GroupMessage || mongoose.model("GroupMessage", groupMessageSchema)
