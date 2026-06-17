const express = require("express");
const router = express.Router();

const {
  loginUser,
  addRating,
  getStores,
  getDashboardStats,
  getStoreRatings,
  getAllUsers,
  getAllStoresAdmin
} = require("../controllers/userController");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/stores", getAllStores);
router.post("/rating", addRating);
router.put("/rating", updateRating);
router.get("/average-rating/:storeId", getAverageRating);
router.get("/dashboard-stats", getDashboardStats);
router.get(
  "/store-ratings",
  getStoreRatings
);
router.get("/all-users", getAllUsers);
router.get(
  "/all-stores",
  getAllStoresAdmin
);

module.exports = router;