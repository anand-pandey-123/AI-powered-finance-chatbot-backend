import express from "express";
import userRouter from "./routes/user-routes.js";
import chatRouter from "./routes/chat-routes.js";
import { config } from "dotenv";
import { connectToDB } from "./config/db-config.js";
import cors from "cors";

config();
connectToDB();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/users", userRouter);

app.use("/api/v1/chats", chatRouter);

app.get("/ping", (req, res) => {
  return res.status(200).json({
    message: "pong",
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
