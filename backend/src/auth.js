import jwt from "jsonwebtoken";
const { sign, verify } = jwt;

export const createToken = (user) =>
  sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "12h" });

export const verifyToken = (token) =>
  verify(token, process.env.JWT_SECRET);
