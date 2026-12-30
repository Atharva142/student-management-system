const express = require("express");
const cors = require("cors");
const studentRoutes = require("./routes/studentRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const notFoundMiddleware = require("./middleware/notFoundMiddleware");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/students", studentRoutes);
app.use(notFoundMiddleware);

app.get("/", (req, res) => {
  res.send("Student Management System API is running");
});
app.use(errorMiddleware);
module.exports = app;