const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/college")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log("❌ MongoDB connection error:", err));

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  regno: { type: String, required: true, unique: true },
  cgpa: { type: Number, required: true }
});

const Student = mongoose.model("Student", studentSchema, "students");

app.get("/api/viewAll", async (req, res) => {
  const students = await Student.find();
  res.send(students);
});

app.post("/api/addNew", async (req, res) => {
  try {
    const { name, regno, cgpa } = req.body;
    const newStudent = new Student({ name, regno, cgpa });
    await newStudent.save();
    res.json({ status: "Data Saved Successfully" });
  } catch (err) {
    if (err.code === 11000) {
      res.json({ status: `${req.body.name} already exists` });
    } else {
      res.json({ status: err.message });
    }
  }
});

app.post("/api/deleteUser", async (req, res) => {
  const { id } = req.body;
  try {
    await Student.findByIdAndDelete(id);
    res.json({ status: "User deleted successfully" });
  } catch (err) {
    res.json({ status: "Error deleting user" });
  }
});

const PORT = 7000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
