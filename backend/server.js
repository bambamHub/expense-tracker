const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const expenseRoutes = require("./routes/expenseRoutes");

const app = express();


// ✅ CORS Setup
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// Middleware
app.use(express.json());

// Routes
app.use("/expenses", expenseRoutes);


// ✅ MongoDB + Server Start
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(process.env.PORT, () =>
      console.log(
        `Server running on port ${process.env.PORT}`
      )
    );
  })
  .catch((err) => console.log(err));
