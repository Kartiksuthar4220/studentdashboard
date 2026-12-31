const express = require("express");
const path = require("path");

const app = express();
const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    },
    {
        id: 4,
        name: "Neha Patel",
        course: "Data Science",
        age: 26,
        feesPaid: true,
        marks: 75
    },
    {
        id: 5,
        name: "Arjun Mehta",
        course: "UI/UX Design",
        age: 25,
        feesPaid: false,
        marks: 58
    },
    {
        id: 6,
        name: "Sneha Iyer",
        course: "MERN Stack",
        age: 23,
        feesPaid: true,
        marks: 92
    }
];

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    const paidCount = students.filter((student) => student.feesPaid).length;
    res.render("dashboard", {
        totalStudents: students.length,
        paidCount,
        unpaidCount: students.length - paidCount
    });
});

app.get("/students", (req, res) => {
    res.render("students", { students });
});

app.get("/students/:id", (req, res) => {
    const studentId = Number(req.params.id);
    const student = students.find((item) => item.id === studentId);

    if (!student) {
        return res.status(404).send("Student not found");
    }

    return res.render("student-details", { student });
});

if (require.main === module) {
    app.listen(3000, () => {
        console.log("Student dashboard running at http://localhost:3000");
    });
}

module.exports = { app, students };
