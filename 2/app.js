const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory "database"
let students = [];

// Simulate async DB operation
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ➕ Add Student (POST)
app.post("/students", async (req, res) => {
    try {
        const { name, dept } = req.body;
        const id = req.body.id || students.length + 1;

        if (!name || !dept) {
            return res.status(400).json({ message: "Name and dept are required" });
        }

        // Simulate DB delay
        await delay(500);

        const newStudent = { id, name, dept };
        students.push(newStudent);

        res.status(201).json({
            message: "Student added successfully",
            data: newStudent
        });

    } catch (error) {
        res.status(500).json({ message: "Error adding student" });
    }
});

// 📥 Get All Students (GET)
app.get("/students", async (req, res) => {
    try {
        // Simulate DB delay
        await delay(500);

        res.json({
            message: "Students fetched successfully",
            data: students
        });

    } catch (error) {
        res.status(500).json({ message: "Error fetching students" });
    }
});

// 🚀 Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})
