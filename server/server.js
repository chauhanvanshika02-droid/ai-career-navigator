require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const aiRoutes = require("./routes/aiRoutes");
const authRoutes = require("./routes/authRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
//const aiRoutes = require("./routes/aiRoutes");

const protect = require("./middleware/authMiddleware");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// Routes
app.use("/api/auth", authRoutes);

app.use("/api/resume", resumeRoutes);

app.use("/api/ai", aiRoutes);



// Root Route
app.get("/", (req, res) => {
  res.send("API Running Successfully");
});

app.get("/ai-direct-test", (req, res) => {
  res.send("Direct AI Route Works");
});


// Protected Route
app.get("/api/protected", protect, (req, res) => {

  res.json({
    message: "Protected route accessed",
    user: req.user,
  });

});


const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});