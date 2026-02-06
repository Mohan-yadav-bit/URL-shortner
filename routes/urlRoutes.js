const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/urlController");

router.post("/api/shorten", ctrl.createShortUrl);
router.get("/api/stats/:code", ctrl.getStats);
router.get("/:code", ctrl.redirectUrl);

module.exports = router;