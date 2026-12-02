import userModal from "../models/user.js";
import User from "../models/user.js";
import jwt from "jsonwebtoken";

const signupController = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    return res.status(201).json({
      status: true,
      message: "User successfully signed up",
    });
  } catch (error) {
    console.log(error.message);

    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "All fields  are required",
      });
    }

    const user = await userModal.findOne({ email });

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    if (email !== user.email) {
      return res.status(400).json({
        status: false,
        message: "Invalid Credentials",
      });
    }
    if (password !== user.password) {
      return res.status(400).json({
        status: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "5min" },
    );

    return res.status(200).json({
      status: true,
      message: "User Logged In",
      user,
      token,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

export { signupController , loginController};
