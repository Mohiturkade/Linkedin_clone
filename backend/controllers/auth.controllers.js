import genToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

const signUp = async (req, res) => {
  try {
    let { firstName, lastName, userName, email, password } = req.body;

    let existedUser = await User.findOne({ email });
    if (existedUser) {
      return res.status(400).json({ message: "Email already exist !" });
    }

    let existUserName = await User.findOne({ userName });
    if (existUserName) {
      return res.status(400).json({ message: "Username already exist !" });
    }

    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must contain atleast 8 characters" });
    }

    let hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      userName,
      email,
      password: hashedPassword,
    });

    let token = await genToken(user._id);
    console.log("Generated Token:", token);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

const login = async (req, res) => {
  try {
    let { email, password } = req.body;

    let existedUser = await User.findOne({ email });
    console.log(existedUser);
    if (!existedUser) {
      return res.status(400).json({ message: "Email is not registered" });
    }

    let isUser = await bcrypt.compare(password, existedUser.password);
    if (!isUser) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    let token = await genToken(existedUser._id);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    let userWithoutPass = existedUser.toObject();
    delete userWithoutPass.password;
    return res.status(201).json(userWithoutPass);
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout user succesfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export { signUp, login, logout };
