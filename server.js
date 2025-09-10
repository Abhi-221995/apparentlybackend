const express = require("express");
const cors = require("cors");
const app = express();
const mongoose = require("mongoose");
const port = 3003;

const mongoUri =
  process.env.MONGODB_URI ||
  "mongodb+srv://abhinav_db_user:3K25Pngz5qCtFVTX@cluster0.depowrp.mongodb.net/revenue1";

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("database connected");
  })
  .catch((error) => {
    console.log("error", error);
  });

app.use(
  cors({
    origin: true, // Allow all origins
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// Define schema for the revenue data (simplified version)
const revenueSchema = new mongoose.Schema(
  {
    recordId: { type: String, unique: true, index: true },
    PLATFORM_TYPE_CODE: String,
    TKID: String,
    AGID: String,
    ESTIMATED_EARNINGS: Number,
    AD_REQUESTS: Number,
    MATCHED_AD_REQUESTS: Number,
    PAGE_VIEWS: Number,
    IMPRESSIONS: Number,
    INDIVIDUAL_AD_IMPRESSIONS: Number,
    CLICKS: Number,
    FUNNEL_REQUESTS: Number,
    FUNNEL_IMPRESSIONS: Number,
    FUNNEL_CLICKS: Number,
    DATE_UPLOADED: String,
    DATE_UPLOADED_PST: String,
    ESTIMATED_CLICKS: Number,
  },
  { strict: false, timestamps: true }
);



const geoRevenueSchema = new mongoose.Schema({
  COUNTRY_NAME: String,
  COUNTRY_CODE: String,
  PLATFORM_TYPE_CODE: String,
  TKID: String,
  AGID: String,
  ESTIMATED_EARNINGS: Number,
  AD_REQUESTS: Number,
  MATCHED_AD_REQUESTS: Number,
  PAGE_VIEWS: Number,
  IMPRESSIONS: Number,
  INDIVIDUAL_AD_IMPRESSIONS: Number,
  CLICKS: Number,
  FUNNEL_REQUESTS: Number,
  FUNNEL_IMPRESSIONS: Number,
  FUNNEL_CLICKS: Number,
  DATE_UPLOADED: String,
  DATE_UPLOADED_PST: String,
  ESTIMATED_CLICKS: Number,
});
const Revenue = mongoose.model("Revenue", revenueSchema);
const GeoRevenue = mongoose.model("GeoRevenue", geoRevenueSchema);

// Route to fetch all revenues (GET request)
app.get("/revenue", (req, res) => {
  Revenue.find()
    .then((data) => {
      res.send(data);
    })
    .catch((error) => {
      res.status(500).send(error);
    });
});

// Backend route to save new revenues (POST request)
app.post("/revenues", (req, res) => {
  try {
    const body = req.body;
    console.log("Received POST request to /revenues with body:", body);

    // Ensure body is an array, if not, wrap it in one
    const rows = Array.isArray(body) ? body : [body];
    console.log("Processing rows:", rows.length);

    // Assign a unique recordId if not present
    const rowsWithIds = rows.map((row) => ({
      ...row,
      recordId: row.recordId || new mongoose.Types.ObjectId().toString(), // Use a generated ObjectId if missing
    }));

    console.log("Rows with IDs:", rowsWithIds);

    // Save the data directly into MongoDB
    Revenue.insertMany(rowsWithIds, { ordered: false, maxTimeMS: 30000})
      .then((saved) => {
        console.log("Successfully saved data:", saved.length, "records");
        res
          .status(201)
          .send({ message: "Data saved", insertedCount: saved.length });
      })
      .catch((error) => {
        console.error("MongoDB insert error:", error);
        res.status(500).send({
          message: "Insert failed",
          error: String(error.message),
          details: error.code || error.name,
        });
      });
  } catch (error) {
    console.error("Unexpected error in POST /revenues:", error);
    res.status(500).send({
      message: "Unexpected error",
      error: String(error.message),
      stack: error.stack,
    });
  }
});
app.get("/georevenue", (req, res) => {
  GeoRevenue.find()
    .then((data) => {
      res.send(data);
    })
    .catch((error) => {
      res.status(500).send(error);
    });
});
// Backend route to save new revenues (POST request)
app.post("/georevenues", (req, res) => {
  try {
    const body = req.body;
    console.log("Received POST request to /revenues with body:", body);

    // Ensure body is an array, if not, wrap it in one
    const rows = Array.isArray(body) ? body : [body];
    console.log("Processing rows:", rows.length);

    // Assign a unique recordId if not present
    const rowsWithIds = rows.map((row) => ({
      ...row,
      recordId: row.recordId || new mongoose.Types.ObjectId().toString(), // Use a generated ObjectId if missing
    }));

    console.log("Rows with IDs:", rowsWithIds);

    // Save the data directly into MongoDB
    GeoRevenue.insertMany(rowsWithIds, { ordered: false, maxTimeMS: 30000 })
      .then((saved) => {
        console.log("Successfully saved data:", saved.length, "records");
        res
          .status(201)
          .send({ message: "Data saved", insertedCount: saved.length });
      })
      .catch((error) => {
        console.error("MongoDB insert error:", error);
        res.status(500).send({
          message: "Insert failed",
          error: String(error.message),
          details: error.code || error.name,
        });
      });
  } catch (error) {
    console.error("Unexpected error in POST /georevenues:", error);
    res.status(500).send({
      message: "Unexpected error",
      error: String(error.message),
      stack: error.stack,
    });
  }
});

app.listen(port, () => {
  console.log("server is running on ", port);
});


