const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/", async (req, res) => {
    try {
        const { name, email, createdAt } = req.body;
        const newUser = new User({ name, email, createdAt });
        await newUser.save();
        res.status(201).json({ message: "User created", user: newUser });
    } catch (err) {
        res.status(500).json({ error: "Failed to create user" });
    }
});

router.get("/", async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
});

module.exports = router;
