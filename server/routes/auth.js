// import from package
const express = require("express");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

// import from files
const User = require("../models/user");
const auth = require("../middlewares/auth");

const authRouter = express.Router();

// ================= SIGN UP =================
authRouter.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User With Same Email Already Exists!" });
    }

    const hashedPassword = await bcryptjs.hash(password, 8);

    let user = new User({
      name,
      email,
      password: hashedPassword,
    });

    user = await user.save();

    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

// ================= SIGN IN =================
authRouter.post("/api/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "User With This Email Does Not Exist!" });
    }

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Incorrect Password!" });
    }

    const token = jwt.sign({ id: user._id }, "passwordKey");

    const { password: pwd, ...userData } = user._doc;

    res.json({ token, ...userData });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

authRouter.post("/tokenIsValid", async (req, res) => {
  try {
    const token = req.header("x-auth-token");
    if (!token) return res.json(false);
    const verified = jwt.verify(token, "passwordKey");
    if (!verified) return res.json(false);

    const user = await User.findById(verified.id);
    if (!user) return res.json(false);
    res.json(true);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// get user data
authRouter.get("/", auth, async (req, res) => {
  const user = await User.findById(req.user);
  res.json({ ...user._doc, token: req.token });
});

module.exports = authRouter;
