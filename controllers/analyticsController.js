const Product = require("../models/product");

exports.recommendProducts = async (req, res) => {
  try {
    const { category, price } = req.query;

    const recommendations = await Product.find({
      category,
      price: { $lte: price }
    });

    res.status(200).json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};