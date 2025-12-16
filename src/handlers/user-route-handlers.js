import User from "../models/user-model.js";
import { generateToken } from "../utils/generateToken.js";
import {
  customErrorResponse,
  successResponse,
} from "../utils/responseObjects.js";
import bcrypt from "bcrypt";

export async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json(
        customErrorResponse({
          message: "Please provide username, email and password",
        })
      );
    }

    const isAlreadyRegistered = await User.findOne({
      email,
    });

    if (isAlreadyRegistered) {
      return res.status(400).json(
        customErrorResponse({
          message: "User already registered",
        })
      );
    }

    const user = new User({
      username,
      email,
      password,
    });

    await user.save();

    return res
      .status(201)
      .json(successResponse("User registered successfully", user));
  } catch (error) {
    console.log("Error in register: ", error);

    return res.status(500).json(customErrorResponse(error));
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json(
        customErrorResponse({
          message: "Please provide email and password",
        })
      );
    }

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(404).json(
        customErrorResponse({
          message: `User with these credentails does not exists`,
        })
      );
    }

    const isPasswordMatching = bcrypt.compareSync(
      password,
      existingUser.password
    );

    if (!isPasswordMatching) {
      return res.status(400).json(
        customErrorResponse({
          message: `Invalid credentials! please try again`,
        })
      );
    }

    return res.status(200).json(
      successResponse("successfully logged In", {
        token: generateToken({
          id: existingUser._id,
          email: existingUser.email,
        }),
      })
    );
  } catch (error) {
    console.log("Error in register: ", error);

    return res.status(500).json(customErrorResponse(error));
  }
}
