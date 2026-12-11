require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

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