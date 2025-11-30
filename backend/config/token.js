import jwt from "jsonwebtoken";

const genToken = async (userId) => {
  try {
    const token = await jwt.sign({ userId }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    returntoken;
  } catch (error) {
    return res.status(400).json({ message: `gen token error ${error}` });
  }
};

export default genToken;
