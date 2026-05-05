const express = require("express");
const router = express.Router();
const {
  getAllCryptos,
  getGainers,
  getNewListings,
  addCrypto,
} = require("../controllers/cryptoController");

// IMPORTANT: specific routes (/gainers, /new) must come BEFORE the dynamic ones
// so Express doesn't mistake "gainers" or "new" for a route parameter

// GET /crypto/gainers — top gainers sorted by 24h change (highest first)
router.get("/gainers", getGainers);

// GET /crypto/new — newest listings sorted by createdAt (newest first)
router.get("/new", getNewListings);

// GET /crypto — all cryptocurrencies
router.get("/", getAllCryptos);

// POST /crypto — add a new cryptocurrency
router.post("/", addCrypto);

module.exports = router;
