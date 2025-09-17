const Revenue = require("../models/Revenue");
const mongoose = require("mongoose");
exports.getAllRevenues = async (req, res) => {
  try {
    const data = await Revenue.find();
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching revenues:", error);
    res.status(500).json({ message: "Failed to fetch revenues", error });
  }
};

exports.createRevenues = async (req, res) => {
  try {
    const body = req.body;
    const rows = Array.isArray(body) ? body : [body];

    const rowsWithIds = rows.map((row) => ({
      ...row,
      recordId: row.recordId || new mongoose.Types.ObjectId().toString(),
    }));

    const saved = await Revenue.insertMany(rowsWithIds, { ordered: false });
    res.status(201).json({ message: "Data saved", insertedCount: saved.length });
  } catch (error) {
    console.error("Error inserting revenues:", error);
    res.status(500).json({ message: "Insert failed", error: error.message });
  }
};
