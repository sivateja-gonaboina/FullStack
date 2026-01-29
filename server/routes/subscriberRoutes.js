const express = require("express");
const router = express.Router();
const Subscriber = require("../models/Subscriber");

// SAVE subscriber
router.post("/", async (req, res) => {
    try {
        const subscriber = new Subscriber(req.body);
        await subscriber.save();
        res.status(201).json(subscriber);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET all subscribers
router.get("/", async (req, res) => {
    try {
        const subscribers = await Subscriber.find();
        res.json(subscribers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
