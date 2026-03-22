import { Router, type IRouter } from "express";
import { AdminLoginBody } from "@workspace/api-zod";

const router: IRouter = Router();

const ADMIN_USERNAME = "circuitsentry_admin";
const ADMIN_PASSWORD = "CS@Admin2024!";
const ADMIN_TOKEN = "cs_admin_token_secure_2024";

router.post("/admin/login", (req, res) => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { username, password } = parsed.data;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    res.json({ token: ADMIN_TOKEN, message: "Login successful" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

export default router;
