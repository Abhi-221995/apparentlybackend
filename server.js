const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
const cors = require("cors");
const mongoose = require("mongoose");

const mongoUri =
  process.env.MONGODB_URI ||
  "mongodb+srv://user_123:user_123@cluster0.qbuuhrc.mongodb.net/revenue";

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("database connected");
  })
  .catch((error) => {
    console.log("error", error);
  });

app.use(express.json());
app.use(cors());

// cspell:words TKTID REVENUE REQUESTS DOMAIN AGID PLATFORM_TYPE_CODE ESTIMATED_EARNINGS DATE TIME TIMESTAMP TIMESTAMP_MS TIMESTAMP_MS_MS
let revenueTable = new mongoose.Schema({
  PLATFORM_TYPE_CODE: String,
  TKTID: String,
  AGID: String,
  ESTIMATED_EARNINGS: Number,
  AD_REQUESTS: Number,
  MATCHED_AD_REQUESTS: Number,
  PAGE_VIEWS: Number,
  IMPRESSIONS: Number,
  INDIVIDUAL_AD_IMPRESSIONS: Number,
  CLICKS:Number,
  FUNNEL_REQUESTS:Number,
  FUNNEL_IMPRESSIONS:Number,
  FUNNEL_CLICKS:Number,
  DATE_UPLOADED: String,
  DATE_UPLOADED_PST: String,
  ESTIMATED_CLICKS:Number,
});

let revenueModel = mongoose.model("revenueTable", revenueTable);

app.get("/revenue", (req, res) => {
  revenueModel
    .find()
    .then((data) => {
      res.send(data);
    })
    .catch((error) => {
      res.status(500).send(error);
    });
});

app.post("/revenues", (req, res) => {
  let data = req.body;
  let revenue = new revenueModel(data);
  revenue
    .save()
    .then(() => {
      res.send("data saved");
    })
    .catch((error) => {
      res.status(500).send(error);
    });
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
