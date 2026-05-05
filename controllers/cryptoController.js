const Crypto = require("../models/Crypto");

// GET /crypto — all cryptocurrencies
const getAllCryptos = async (req, res) => {
  try {
    const cryptos = await Crypto.find().sort({ createdAt: -1 });
    res.status(200).json({ cryptos });
  } catch (error) {
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// GET /crypto/gainers — sorted by highest 24h change
const getGainers = async (req, res) => {
  try {
    const gainers = await Crypto.find().sort({ change24h: -1 });
    res.status(200).json({ cryptos: gainers });
  } catch (error) {
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// GET /crypto/new — most recently added
const getNewListings = async (req, res) => {
  try {
    const newListings = await Crypto.find().sort({ createdAt: -1 });
    res.status(200).json({ cryptos: newListings });
  } catch (error) {
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

// POST /crypto — add a new cryptocurrency
const addCrypto = async (req, res) => {
  const { name, symbol, price, image, change24h } = req.body;

  // Validate required fields
  if (!name || !symbol || price === undefined || !image || change24h === undefined) {
    return res.status(400).json({
      message: "Please provide name, symbol, price, image, and change24h",
    });
  }

  try {
    const crypto = await Crypto.create({ name, symbol, price, image, change24h });

    res.status(201).json({
      message: "Cryptocurrency added successfully",
      crypto,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    res.status(500).json({ message: "Server error. Please try again." });
  }
};

module.exports = { getAllCryptos, getGainers, getNewListings, addCrypto };
