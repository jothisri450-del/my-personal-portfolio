
const express = require("express");
const path = require("path");
require("dotenv").config();
const db = require("./database");
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        message: "Portfolio backend is working successfully!"
    });
});



// Save contact form messages
app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;

    const sql = `
        INSERT INTO contacts (name, email, subject, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, subject, message], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Unable to save your message."
            });
        }

        res.json({
            message: "Your message has been sent successfully!"
        });
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
});
