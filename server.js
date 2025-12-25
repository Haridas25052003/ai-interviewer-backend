
// -------------------- IMPORTS --------------------
const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
require("dotenv").config();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken"); // optional

// Models
const User = require("./models/User");
const Answer = require("./models/Answer");

// -------------------- MONGODB CONNECTION --------------------
/*mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("MongoDB connection error:", err));
*/
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("MongoDB connection error ❌", err));


// -------------------- EXPRESS APP --------------------
const app = express();
//app.use(express.static("public"));
//added for the testing purpose static webpage
app.use(cors());
app.use(bodyParser.json());

// -------------------- ROUTES --------------------

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

// 📌 User Registration
// 📌 User Registration
app.post("/register", async (req, res) => {
  try {
    console.log("📥 Signup request received:", req.body); // DEBUG

    const { fullName, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("⚠️ Email already registered:", email); // DEBUG
      return res.status(400).json({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ fullName, email, password: hashedPassword });
    await newUser.save();

    console.log("✅ New user saved:", newUser); // DEBUG
    res.status(201).json({ message: "User registered successfully!" });
  } catch (err) {
    console.error("❌ Error in /register:", err); // DEBUG
    res.status(500).json({ error: "Failed to register user" });
  }
});

// 📌 User Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    // Optional: JWT token
    // const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({
      message: "Login successful!",
      userId: user._id,
      fullName: user.fullName,
      email: user.email,
      // token
    });
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

// 📌 Submit Answer
app.post("/submit-answer", async (req, res) => {
  try {
    const { userId, question, answer, score } = req.body;

    const newAnswer = new Answer({ user: userId, question, answer, score });
    await newAnswer.save();

    res.status(200).json({ message: "Answer saved successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save answer" });
  }
});

// 📌 Get User Answers (History)
app.get("/user-answers/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const answers = await Answer.find({ user: userId }).sort({ date: -1 });
    res.status(200).json(answers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch answers" });
  }
});

// 📌 Get All Users (no passwords)
app.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).send("Server error");
  }
});

// -------------------- START SERVER --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
