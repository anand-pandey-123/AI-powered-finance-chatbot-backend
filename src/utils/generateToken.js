import jwt from "jsonwebtoken";
import { config } from "dotenv";
config();

export const generateToken = (payload) => {
  const secret = process.env.JWT_SECRET;
  const token = jwt.sign(payload, secret, { expiresIn: "1d" });

  return token;
};
