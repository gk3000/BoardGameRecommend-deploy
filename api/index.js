const express = require("express");
const app = express();
const port = process.env.port || 3040;
require("dotenv").config();
//================ Enabling express to use body of the request ================================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
//================ CORS ================================
const cors = require("cors");
app.use(cors({
   origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Accept", "X-Requested-With"],
  preflightContinue: false,
  optionsSuccessStatus: 204
}));
// =============== DATABASE CONNECTION =====================
const mongoose = require("mongoose");
// to print incoming requests from mongoose in the terminal
mongoose.set("debug", true);
async function connecting() {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("Connected to the DB");
  } catch (error) {
    console.log(
      "ERROR: Seems like your DB is not running, please start it up !!!",
    );
  }
}
connecting();

// =============== ROUTES ==============================
app.use("/api/users", require("./routes/users_routes"));
app.use("/api/games", require("./routes/games_routes"));
app.use("/api/favourites", require("./routes/favourites_routes"));
// app.use("/import", require("./controllers/games_to_DB"));
// =============== START SERVER =====================
// Export the Express API to be available for the serverless function handler
module.exports = app;

if (process.env.NODE_ENV !== 'production') {

  // Serve static files from the dist directory
  app.use(express.static("dist"));
  // Serve index.html for all other requests
  app.get("/{*splat}", (req, res) => {
    res.sendFile(__dirname + "/dist/index.html");
  });
  // Start the server
  app.listen(port, () => console.log("🚀 Listening on port: " + port + " 🚀"));
}

