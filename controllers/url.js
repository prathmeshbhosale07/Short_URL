const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function handleGenerateNewShortURL(req, res) {
  if (!req.body || !req.body.url) {
    return res.status(400).json({ error: "url is required" });
  }

  const shortID = nanoid(8);

  await URL.create({
    ShortID: shortID,
    redirectURL: req.body.url,
    visitHistory: [],
  });

  return res.json({ id: shortID });
}

async function handleGetAnalytics(req, res) {
  const result = await URL.findOne({ ShortID: req.params.shortID });

  if (!result) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleGenerateNewShortURL,
  handleGetAnalytics,
};
