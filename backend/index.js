require("dotenv").config();
const express = require("express");
const app = express();
const path = require("path");
const connectionDB = require("./cocfig/connect");
const ProuductRoute = require("./feature/products/product.route");
const UserRoute = require("./feature/user/user.route");
const AuthRoute = require("./feature/auth/auth.route");
const globelerorrs = require("./midelwareerorr/globelErorr");
const helmet = require("helmet");
const express_rate_limit = require("express-rate-limit");
const cors = require("cors");

connectionDB();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:4200",
  }),
);

app.use(express.json({ limit: "10kb" }));
app.use(helmet());
app.set("query parser", "extended");
app.use(
  express_rate_limit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    ipv6Subnet: 56,
  }),
);

app.use(express.static(path.join(__dirname, "public")));
app.use("/auth", AuthRoute);
app.use("/data", ProuductRoute);
app.use("/users", UserRoute);

app.get("/products", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "public", "index.html"));
});

app.use("/", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "public", "erorr.html"));
});
app.use(globelerorrs);

module.exports = app;
