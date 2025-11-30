import User from "../models/user.model.js";

export const signUp = async (req, res) => {
  try {
    const { userName, email, password, mobile } = req.body;
    const checkUserByUserName = await User.findOne({ userName });
    if (checkUserByUserName) {
      return res.status(400).json({ message: "UserName already exist" });
    }
    const checkUserByUserEmail = await User.findOne({ email });
    if (checkUserByUserEmail) {
      return res.status(400).json({ message: "Email already exist" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be atleast 6 character long" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    if (mobile.length < 10) {
      return res
        .status(400)
        .json({ message: "Mobile No should be atleast 10 digits long" });
    }

    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
    });

    const token = await genToken(user, _id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "Strict",
      secure: true,
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(400).json({ message: `SignUp error ${error}` });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email does not exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect Password" });
    }

    const token = await genToken(user, _id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "Strict",
      secure: false,
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(400).json({ message: `SignUp error ${error}` });
  }
};

export const signOut = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "log out successfully" });
  } catch (error) {
    return res.status(500).json(`Sign out error ${error}`);
  }
};
