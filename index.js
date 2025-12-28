const express = require("express");
const connectDB = require("./src/config/dbController");
const cookieParser = require("cookie-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();

// CORS Middleware
app.use(cors({
  origin: "http://127.0.0.1:5500",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

connectDB();

const authRoutes = require("./src/routes/routes");
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Authentication Backend Running Successfully!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


