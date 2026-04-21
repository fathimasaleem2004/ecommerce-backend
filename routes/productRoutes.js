const express = require("express");
const router = express.Router();
const controller = require("../controllers/productController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.post("/", verifyToken, isAdmin, controller.createProduct);
router.get("/", controller.getProducts);
router.put("/:id", verifyToken, isAdmin, controller.updateProduct);
router.delete("/:id", verifyToken, isAdmin, controller.deleteProduct);

module.exports = router;