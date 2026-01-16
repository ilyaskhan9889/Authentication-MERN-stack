import jwt from "jsonwebtoken";
export const generateTokenSetCookie = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "15d",
  });
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV !== "production",
    maxAge: 15 * 24 * 60 * 60 * 1000,// 15 days
  });
};