import userModal from "../models/user.js";
import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { sendEmailOTP } from "../services/email.js";
import { v4 as uuidv4 } from "uuid";

const signupController = async (req, res) => {
  try {
    const { password, ...rest } = req.body;

    if (!password) {
      return res.status(400).json({
        status: false,
        message: "Password is required",
      });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedpassword = await bcrypt.hash(password, salt);

    const user = new User({ ...rest, password: hashedpassword });
    await user.save();

    const otp = uuidv4().slice(0, 6);

    sendEmailOTP(req.body.email, otp);
    console.log(hashedpassword);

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
        message: "All fields are required",
      });
    }

    const user = await userModal.findOne({ email });

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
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
    console.log(error.message);
    return res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

export { signupController, loginController };
