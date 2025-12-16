import { generateResponse } from "../utils/generateResponse.js";
import {
  customErrorResponse,
  successResponse,
} from "../utils/responseObjects.js";

const history = {};

export async function conversation(req, res) {
  try {
    const { userId, message } = req.body;

    if (!userId || !message) {
      return res
        .status(400)
        .json(
          customErrorResponse({ message: "Please provide userId and message" })
        );
    }

    if (!history[userId]) {
      history[userId] = [];
    }

    const messageList = [
      ...history[userId],
      { role: "user", parts: [{ text: message }] },
    ];

    const response = await generateResponse(messageList);

    if (!response) {
      throw new Error(
        "The LLM reached its token limit. Please try again after sometime."
      );
    }

    messageList.push({ role: "model", parts: [{ text: response }] });

    history[userId] = messageList;

    return res
      .status(200)
      .json(
        successResponse("successfully generated", JSON.parse(response ?? {}))
      );
  } catch (error) {
    console.log("Error in conversation: ", error);

    return res.status(500).json(customErrorResponse(error));
  }
}
