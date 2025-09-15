const mongoose = require("mongoose");

const geoRevenueSchema = new mongoose.Schema(
  {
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
  },
  { strict: false, timestamps: true }
);

module.exports = mongoose.model("GeoRevenue", geoRevenueSchema);

