import userModal from "../models/user.js";

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userModal.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    return res.status(200).json({
      userFounded: true,
      message: "User deleted",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const editUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, username } = req.body;

    const user = await userModal
      .findByIdAndUpdate(
        id,
        { name, username },
        { new: true, runValidators: true },
      )
      .select("-password");

    if (!user) {
      return res.status(404).json({
        userFounded: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      userFounded: true,
      message: " User Edited Successfully ",
      user,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const user = await userModal.find().select("-password");

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};
