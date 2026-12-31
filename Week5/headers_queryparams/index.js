
import express from "express";

const app = express();
const PORT = 8080;

// SUM
app.get("/sum", (req, res) => {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    res.json({
        answer: a + b
    });
});

// SUBTRACTION
app.get("/sub", (req, res) => {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    res.json({
        answer: a - b
    });
});

// MULTIPLICATION
app.get("/multiply", (req, res) => {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    res.json({
        answer: a * b
    });
});

// DIVISION
app.get("/divide", (req, res) => {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    if (b === 0) {
        return res.status(400).json({
            error: "Cannot divide by zero"
        });
    }

    res.json({
        answer: a / b
    });
});

// SERVER
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
