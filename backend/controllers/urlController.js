import Url from "../models/Url.js";
import shortid from "shortid";

export const createShortUrl = async (req, res) => {
  try {
    let { url, validity, shortcode } = req.body;
    if (!url) return res.status(400).json({ error: "URL is required" });

    if (!shortcode) shortcode = shortid.generate();
    if (await Url.findOne({ shortcode })) return res.status(400).json({ error: "Shortcode already exists" });

    const expiry = new Date(Date.now() + (validity || 30) * 60000);

    const newUrl = await Url.create({
      longUrl: url,
      shortcode,
      expiry,
      clicks: [],
    });

    res.json({
      shortLink: `${process.env.BASE_URL}/${shortcode}`,
      expiry,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const getStats = async (req, res) => {
  try {
    const url = await Url.findOne({ shortcode: req.params.shortcode });
    if (!url) return res.status(404).json({ error: "Not found" });

    res.json({
      longUrl: url.longUrl,
      shortcode: url.shortcode,
      expiry: url.expiry,
      clicksCount: url.clicks.length,
      clicks: url.clicks,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
