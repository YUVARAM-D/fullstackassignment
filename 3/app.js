const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Joi = require("joi");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/placementDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB connection error:", err));

// Student Schema with timestamps and required fields
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  package: { type: Number, required: true }
}, { timestamps: true });

const Student = mongoose.model("Student", studentSchema);

// Validation schema with Joi
const studentValidationSchema = Joi.object({
  name: Joi.string().min(2).required(),
  company: Joi.string().min(2).required(),
  package: Joi.number().min(0).required()
});

// Seed sample data
app.post("/seed", async (req, res) => {
  try {
    await Student.deleteMany({}); // Clear existing
    const sampleStudents = [
      { name: "John Doe", company: "Google", package: 120000 },
      { name: "Jane Smith", company: "Microsoft", package: 110000 },
      { name: "Bob Johnson", company: "Amazon", package: 105000 }
    ];
    const students = await Student.insertMany(sampleStudents);
    res.json({ message: "Sample data seeded", data: students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ➕ Add Student
app.post("/students", async (req, res) => {
  try {
    const { error } = studentValidationSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { name, company, package: pkg } = req.body;
    const student = new Student({ name, company, package: pkg });
    await student.save();

    res.status(201).json({
      message: "Student added successfully",
      data: student
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get All Students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ count: students.length, data: students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👁️ Get Student by ID
app.get("/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✏️ Update Student
app.put("/students/:id", async (req, res) => {
  try {
    const { error } = studentValidationSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student updated", data: student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🗑️ Delete Student
app.delete("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🚀 Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("Endpoints: /students (GET/POST), /students/:id (GET/PUT/DELETE), /seed (POST)");
});

