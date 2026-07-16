const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "SecureSphere Backend Running 🚀"
  });
});

// Alerts API
app.get("/api/alerts", (req, res) => {
  res.json([
    {
      employee: "Raj Sharma",
      activity: "Downloaded 500 Files",
      risk: "High",
      status: "🔴"
    },
    {
      employee: "Priya Singh",
      activity: "Login at 2:30 AM",
      risk: "Medium",
      status: "🟡"
    },
    {
      employee: "Aman Verma",
      activity: "USB Device Connected",
      risk: "High",
      status: "🔴"
    },
    {
      employee: "Simran Kaur",
      activity: "Password Changed",
      risk: "Low",
      status: "🟢"
    }

  ]);
});

// Dashboard API
app.get("/api/dashboard", (req, res) => {
  res.json({
    totalUsers: 125,
    riskAlerts: Math.floor(Math.random() * 10) + 5,
    privilegedUsers: 16,
    threatScore: Math.floor(Math.random() * 30) + 70
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});