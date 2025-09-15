const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const revenueRoutes = require("./routes/revenueRoutes");
const geoRevenueRoutes = require("./routes/geoRevenueRoutes");

const app = express();

// Connect to MongoDB
connectDB();

// Middlewares
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// Routes
app.use("/revenue", revenueRoutes);
app.use("/georevenue", geoRevenueRoutes);

module.exports = app;
