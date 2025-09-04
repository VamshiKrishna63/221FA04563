import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import logger from "./middleware/logger.js";
import urlRoutes from "./routes/urlRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(logger); // custom logger

// Routes
app.use("/api/shorturls", urlRoutes);

// Redirect handler
import Url from "./models/Url.js";
app.get("/:shortcode", async (req, res) => {
  try {
    const url = await Url.findOne({ shortcode: req.params.shortcode });

    if (!url) return res.status(404).json({ error: "Shortcode not found" });
    if (url.expiry < Date.now()) return res.status(410).json({ error: "Link expired" });

    // Analytics
    url.clicks.push({
      timestamp: new Date(),
      referrer: req.headers.referer || "direct",
      ip: req.ip,
    });
    await url.save();

    return res.redirect(url.longUrl);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
