const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userRegister = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json("Fille the data completely");
    } else {
      const userExist = await userModel.findOne({ email });
      if (userExist) {
        return res.status(400).json("User already exist");
      } else {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
          name: username,
          email,
          password: hashedPassword,
        });
        const token = jwt.sign(
          {
            id: user._id,
            role: user.role,
          },
          process.env.JWT_SECRET,
          { expiresIn: "1d" }
        );
        res.cookie("token", token, {
          httpOnly: true,
        });
        return res.status(201).json({
          message: "User Register Successfully",
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        });
      }
    }
  } catch (err) {
    return res.status(500).json(err.message);
  }
};

const userLogin = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ message: "Fill the data completely" });
  } else {
    const userExist = await userModel.findOne({ email });
    if (userExist) {
      const passwordMatch = await bcrypt.compare(password, userExist.password);
      if (passwordMatch) {
        const token = jwt.sign(
          {
            id: userExist._id,
            role: userExist.role,
          },
          process.env.JWT_SECRET,
          { expiresIn: "1d" }
        );
        res.cookie("token", token, {
          httpOnly: true,
        });
        return res.status(201).json({
          message: "User Login Successfully",
          user: {
            id: userExist._id,
            name: userExist.name,
            email: userExist.email,
            role: userExist.role,
          },
        });
      } else {
        res.status(400).json("Password is incorrect");
      }
    } else {
      res.status(400).json("User not found");
    }
  }
};

// Get current user info

const getMe = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { userRegister, userLogin, getMe };
