import { customErrorResponse } from "../utils/responseObjects.js";
import jwt from "jsonwebtoken";
import { config } from "dotenv";
config();

export async function authenticate(req, res, next) {
  try {
    const token = req.headers["x-access-token"];
    if (!token) {
      return res
        .status(401)
        .json(customErrorResponse({ message: "Unauthorized" }));
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
      return res
        .status(401)
        .json(customErrorResponse({ message: "Unauthorized" }));
    }
    req.user = decoded;
    next();
  } catch (error) {
    console.log("Error in register: ", error);

    return res.status(500).json(customErrorResponse(error));
  }
}
