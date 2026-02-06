const Url = require("../models/Url");
const generateCode = require("../utils/generateCode");

exports.createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    const code = generateCode();

    const newUrl = await Url.create({
      originalUrl,
      shortCode: code
    });

    res.json({
      shortUrl: `http://localhost:5000/${code}`
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.redirectUrl = async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });

  if (!url) return res.status(404).send("Not found");

  url.clicks++;
  await url.save();

  res.redirect(url.originalUrl);
};

exports.getStats = async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  res.json(url);
};