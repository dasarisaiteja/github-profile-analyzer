const axios = require("axios");
const db = require("../config/db");

const githubAPI = process.env.GITHUB_API;

exports.analyzeProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const response = await axios.get(`${githubAPI}/${username}`);

    const user = response.data;

    const profileData = {
      github_id: user.id,
      username: user.login,
      name: user.name,
      bio: user.bio,
      public_repos: user.public_repos,
      followers: user.followers,
      following: user.following,
      location: user.location,
      profile_url: user.html_url,
      avatar_url: user.avatar_url,
      account_created_at: new Date(user.created_at)
      .toISOString()
      .slice(0, 19)
      .replace("T", " ")
    };

    const sql = `
      INSERT INTO github_profiles 
      (github_id, username, name, bio, public_repos, followers, following, location, profile_url, avatar_url, account_created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
      name = VALUES(name),
      bio = VALUES(bio),
      public_repos = VALUES(public_repos),
      followers = VALUES(followers),
      following = VALUES(following),
      location = VALUES(location),
      profile_url = VALUES(profile_url),
      avatar_url = VALUES(avatar_url),
      account_created_at = VALUES(account_created_at)
    `;

    const values = [
      profileData.github_id,
      profileData.username,
      profileData.name,
      profileData.bio,
      profileData.public_repos,
      profileData.followers,
      profileData.following,
      profileData.location,
      profileData.profile_url,
      profileData.avatar_url,
      profileData.account_created_at
    ];

    db.query(sql, values, (err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          error: err.message
        });
      }

      res.status(200).json({
        success: true,
        message: "Profile analyzed and stored successfully",
        data: profileData
      });
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "GitHub user not found",
      error: error.message
    });
  }
};

exports.getAllProfiles = (req, res) => {
  const sql = "SELECT * FROM github_profiles ORDER BY analyzed_at DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message
      });
    }

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  });
};

exports.getSingleProfile = (req, res) => {
  const { username } = req.params;

  const sql = "SELECT * FROM github_profiles WHERE username = ?";

  db.query(sql, [username], (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    res.status(200).json({
      success: true,
      data: results[0]
    });
  });
};
