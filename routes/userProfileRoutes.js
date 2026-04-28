const express = require("express");
const router = express.Router();
const profileController = require("../controllers/userProfile");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", verifyToken, profileController.getProfile);
router.put("/", verifyToken, profileController.updateProfile);
router.delete("/", verifyToken, profileController.deleteProfile);

module.exports = router;