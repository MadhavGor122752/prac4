const express = require("express");
const axios = require("axios");
const app = express();

// Home Route
app.get("/", (req, res) => {
    res.send(`
    <html>
    <head><title>flM Lab</title></head>
    <body>
        <h1>Hello Open Source Lab</h1>
        <p>Express + Axios Demo</p>
        <a href="/api/info">JSON Info</a><br>
        <a href="/api/user">Fetch User</a>
    </body>
    </html>
    `);
});

// API Route 1
app.get("/api/info", (req, res) => {
    res.json({
        name: "flM Lab",
        subject: "Open Source Technology",
        semester: "BE 6th Sem"
    });
});

// API Route 2
app.get("/api/user", async (req, res) => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users/1");
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch user" });
    }
});

// Start Server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});