const express = require("express");
const router = express.Router();
const Category = require("../models/category");

// Route to fetch all categories
router.get("/categories", async (req, res) => {
  try {
    const categories = await Category.find();
    console.log('Categories fetched from DB:', categories);
    res.status(200).json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
