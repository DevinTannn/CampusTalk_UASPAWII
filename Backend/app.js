require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const configuredOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const localFrontendOrigin = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

app.use(cors({
  origin(origin, callback) {
    if (!origin || configuredOrigins.includes(origin) || localFrontendOrigin.test(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error(`Origin ${origin} tidak diizinkan oleh CORS.`));
  },
}));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Terhubung ke MongoDB"))
  .catch((err) => console.error("Koneksi MongoDB gagal:", err));

const userRoutes = require("./routes/userRoutes");
const groupRoutes = require("./routes/groupRoutes");
const channelRoutes = require("./routes/channelRoutes");
const messageRoutes = require("./routes/messageRoutes");

const errorHandler = require("./middleware/errorHandler");

app.use("/users", userRoutes);
app.use("/groups", groupRoutes);
app.use("/channels", channelRoutes);
app.use("/messages", messageRoutes);
console.log("Semua rute berhasil didaftarkan!");

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});