const express = require("express");
const path = require("path");
const cors = require("cors");
const Database = require("better-sqlite3");
const cropCatalog = require("./crop-data");

const app = express();
const PORT = 3000;

const database = new Database(path.join(__dirname, "krishiinsight.db"));

database.exec(`
  CREATE TABLE IF NOT EXISTS farm_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    location TEXT NOT NULL,
    soil_type TEXT DEFAULT '',
    soil_ph REAL,
    planting_season TEXT DEFAULT '',
    water_availability TEXT DEFAULT '',
    submitted_at TEXT NOT NULL
  )
`);

const insertFarm = database.prepare(`
  INSERT INTO farm_submissions (
    location,
    soil_type,
    soil_ph,
    planting_season,
    water_availability,
    submitted_at
  )
  VALUES (
    @location,
    @soilType,
    @soilPh,
    @plantingSeason,
    @waterAvailability,
    @submittedAt
  )
`);

const getRecentFarms = database.prepare(`
  SELECT
    id,
    location,
    soil_type AS soilType,
    soil_ph AS soilPh,
    planting_season AS plantingSeason,
    water_availability AS waterAvailability,
    submitted_at AS submittedAt
  FROM farm_submissions
  ORDER BY id DESC
  LIMIT 100
`);

app.use(
  cors({
    origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
  })
);

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.get("/api/health", (request, response) => {
  response.json({
    status: "ok",
    message: "KrishiInsight backend is running",
  });
});

app.get("/api/history", (request, response) => {
  response.json({
    submissions: getRecentFarms.all(),
  });
});

app.post("/api/recommendations", (request, response) => {
  const {
    location,
    soilType = "",
    soilPh = "",
    plantingSeason = "",
    waterAvailability = "",
  } = request.body || {};

  if (typeof location !== "string" || location.trim() === "") {
    return response.status(400).json({
      error: "Please provide a village, town, or district.",
    });
  }

  if (typeof soilType !== "string") {
    return response.status(400).json({
      error: "Please choose a valid soil type.",
    });
  }

  const parsedSoilPh =
    soilPh === "" || soilPh === null ? null : Number(soilPh);

  if (
    parsedSoilPh !== null &&
    (!Number.isFinite(parsedSoilPh) || parsedSoilPh < 0 || parsedSoilPh > 14)
  ) {
    return response.status(400).json({
      error: "Soil pH must be a number from 0 to 14.",
    });
  }

  const allowedSeasons = ["", "kharif", "rabi", "zaid"];
  if (!allowedSeasons.includes(plantingSeason)) {
    return response.status(400).json({
      error: "Please choose a valid planting season.",
    });
  }

  const allowedWaterOptions = ["", "irrigated", "rainfed", "limited", "unknown"];
  if (!allowedWaterOptions.includes(waterAvailability)) {
    return response.status(400).json({
      error: "Please choose a valid water availability option.",
    });
  }

  const farmDetails = {
    location: location.trim(),
    soilType,
    soilPh: parsedSoilPh,
    plantingSeason,
    waterAvailability,
    submittedAt: new Date().toISOString(),
  };

  const result = insertFarm.run(farmDetails);

  const normalizedLocation = location.trim().toLowerCase();
  const isInPilotRegion =
    normalizedLocation.includes("bhopal") ||
    normalizedLocation.includes("madhya pradesh") ||
    /\bmp\b/.test(normalizedLocation);

  const cropCandidates = isInPilotRegion
    ? cropCatalog.filter((crop) => crop.season === plantingSeason)
    : [];

  response.status(201).json({
    status: "received",
    message: cropCandidates.length
      ? "These are seasonal candidates for your region; check local soil and water conditions before choosing."
      : "No source-backed crop candidate is available for this location and season yet.",
    id: result.lastInsertRowid,
    farmDetails,
    recommendations: cropCandidates.map((crop) => ({
      crop: crop.crop,
      season: crop.season,
      region: crop.region,
      reason: crop.note,
      sourceTitle: crop.sourceTitle,
      sourceUrl: crop.sourceUrl,
    })),
  });
});

app.listen(PORT, () => {
  console.log(`KrishiInsight backend is running at http://localhost:${PORT}`);
});