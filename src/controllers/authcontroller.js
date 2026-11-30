import User from "../models/user.js";

const signupController = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    return res.status(201).json({
        status : true,
        message : "User successfully signed up"
    })
  } catch (error) {
    console.log(error.message);
    
    return res.status(400).json({
        status : false,
        message : error.message
    })
  }
};


export {signupController}