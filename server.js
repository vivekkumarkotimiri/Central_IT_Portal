const express = require("express");
const path = require("path");

const app = express();
const PORT = 3007;

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Central IT Portal running at:`);
    console.log(`http://localhost:${PORT}`);
    console.log(`http://192.168.70.14:${PORT}`);
});