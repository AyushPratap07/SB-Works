import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//--------------------------------
// Generate JWT Token
//--------------------------------
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

//--------------------------------
// @desc   Register new user
// @route  POST /api/users/register
// @access Public
//--------------------------------
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if all fields exist
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists!" });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create User
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role, // either "client" or "freelancer"
    });

    // Return user info + token
    res.status(201).json({
      message: "User registered successfully!",
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      token: generateToken(newUser._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//--------------------------------
// @desc   Login User
// @route  POST /api/users/login
// @access Public
//--------------------------------
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check missing fields
    if (!email || !password) {
      return res.status(400).json({ message: "Email & Password required!" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid Email!" });
    }

    // Check password match
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password!" });
    }

    res.json({
      message: "Login Successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//--------------------------------
// @desc   Get User Profile
// @route  GET /api/users/profile
// @access Private
//--------------------------------
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found!" });
    }

    res.json({
      message: "User Profile",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
