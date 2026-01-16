import mongoose from "mongoose"

const messageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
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
    disappearingAfter: {
      type: Number,
      enum: [null, 86400000, 604800000, 7776000000], // 24h, 7d, 90d in ms
      default: null,
    },
    expiryDate: Date,
    isDeleted: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

// TTL index for auto-deletion of disappearing messages
messageSchema.index({ expiryDate: 1 }, { expireAfterSeconds: 0, sparse: true })

export default mongoose.models.Message || mongoose.model("Message", messageSchema)
