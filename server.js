const express = require("express");
const cors = require("cors");
const session = require("express-session");

require("dotenv").config();

const authRoutes = require("./routes/auth");
const twitterRoutes = require("./routes/twitter");
const connectionRoutes = require("./routes/connections");

// DEBUG
console.log("authRoutes =", authRoutes);
console.log("twitterRoutes =", twitterRoutes);
console.log("connectionRoutes =", connectionRoutes);

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true
}));

// Keep only one route enabled for now
  app.use("/connections", connectionRoutes);

  app.use("/auth", authRoutes);
  app.use("/twitter", twitterRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Twin Backend Running"
    });
});
const PORT = process.env.PORT || 8080;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`✅ Server Started on http://0.0.0.0:${PORT}`);
});
