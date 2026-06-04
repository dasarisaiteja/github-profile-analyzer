const express = require("express");

const {
  analyzeProfile,
  getAllProfiles,
  getSingleProfile
} = require("../controllers/profileController");

const router = express.Router();

router.get("/", getAllProfiles);

router.post("/analyze/:username", analyzeProfile);

router.get("/", getAllProfiles);

router.get("/:username", getSingleProfile);

module.exports = router;
