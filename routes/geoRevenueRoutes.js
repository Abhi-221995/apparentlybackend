const express = require("express");
const router = express.Router();
const geoRevenueController = require("../controllers/geoRevenueController");

router.get("/", geoRevenueController.getAllGeoRevenues);
router.post("/", geoRevenueController.createGeoRevenues);

module.exports = router;
