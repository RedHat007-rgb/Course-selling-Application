import mongoose from "mongoose";
const PurchaseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  purchasedAt: {
    type: Date,
    default: Date.now,
  },
});

export const Purchase = mongoose.model("Purchase", PurchaseSchema);
