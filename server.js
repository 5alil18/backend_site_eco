require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());

///////////database
const connectDB = require("./config/db");
connectDB();

///////////Redis
const { connectRedis } = require("./config/redis");
connectRedis();

/////////////image upload
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//////////////routes
const categoryRoute = require("./routes/categoryRoute");
app.use("/api/category", categoryRoute);

const authRoutes = require("./routes/authRoute");
app.use("/api/auth", authRoutes);

const productRoutes = require("./routes/productRoute");
app.use("/api/product", productRoutes);

const port = process.env.PORT;
app.listen(port, () => {
  console.log("server is runing in port " + port);
});
