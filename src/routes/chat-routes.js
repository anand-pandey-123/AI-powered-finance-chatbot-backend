import { Router } from "express";
import { conversation } from "../handlers/chat-route-handlers.js";
import { authenticate } from "../middlewares/auth-middleware.js";

const router = Router();

router.post("/chat", conversation);

export default router;
