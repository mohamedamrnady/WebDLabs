const express = require("express");
const cors = require("cors");
const courseRouter = require("./routes/courseRouter");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// GET /api/health - liveness check
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/courses", courseRouter);

module.exports = app;
