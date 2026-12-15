const express = require("express");
const router = express.Router();

const {
  createListing,
  getAllListings,
  getListingById,
  deleteListing,
  updateListingStatus,
} = require("../controllers/listingController");

const auth = require("../middleware/authMiddleware");

// ✅ PUBLIC ROUTES (NO TOKEN)
router.get("/", getAllListings);
router.get("/:id", getListingById);

// 🔒 PROTECTED ROUTES
router.post("/", auth, createListing);
router.delete("/:id", auth, deleteListing);
router.patch("/:id/status", auth, updateListingStatus);

module.exports = router;