import mongoose from "mongoose";

const ClickSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  referrer: String,
  ip: String,
});

const UrlSchema = new mongoose.Schema({
  longUrl: { type: String, required: true },
  shortcode: { type: String, required: true, unique: true },
  expiry: { type: Date, required: true },
  clicks: [ClickSchema],
});

export default mongoose.model("Url", UrlSchema);
