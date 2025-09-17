const GeoRevenue = require("../models/GeoRevenue");
const mongoose = require("mongoose");
exports.getAllGeoRevenues = async (req, res) => {
  try {
    const data = await GeoRevenue.find();
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching geo revenues:", error);
    res.status(500).json({ message: "Failed to fetch geo revenues", error });
  }
};

exports.createGeoRevenues = async (req, res) => {
  try {
    const body = req.body;
    const rows = Array.isArray(body) ? body : [body];

    const rowsWithIds = rows.map((row) => ({
      ...row,
      recordId: row.recordId || new mongoose.Types.ObjectId().toString(),
    }));

    const saved = await GeoRevenue.insertMany(rowsWithIds, { ordered: false });
    res.status(201).json({ message: "Data saved", insertedCount: saved.length });
  } catch (error) {
    console.error("Error inserting geo revenues:", error);
    res.status(500).json({ message: "Insert failed", error: error.message });
  }
};
