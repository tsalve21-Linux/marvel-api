const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const MONGO_URL = process.env.MONGO_URL;

// MongoDB connection
mongoose.connect(MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.error("Mongo Error:", err));

const avengerSchema = new mongoose.Schema({
    name: String,
    power: String
});

const Avenger = mongoose.model("Avenger", avengerSchema);

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "UP" });
});

// Add avenger
app.post("/avengers", async (req, res) => {
    try {
        const { name, power } = req.body;

        const avenger = new Avenger({ name, power });

        await avenger.save();

        res.status(201).json({
            message: "Avenger added successfully",
            data: avenger
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all avengers
app.get("/avengers", async (req, res) => {
    try {
        const avengers = await Avenger.find();

        res.json(avengers);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server
const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});