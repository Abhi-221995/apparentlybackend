const express = require("express");
const router = express.Router();
const revenueController = require("../controllers/revenueController");

router.get("/", revenueController.getAllRevenues);
router.post("/", revenueController.createRevenues);

module.exports = router;
