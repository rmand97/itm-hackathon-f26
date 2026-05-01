const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the Hackathon API!",
        hint: "Some secrets are worth digging for... even in image metadata",
        status: "ready",
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
