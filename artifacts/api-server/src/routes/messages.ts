import { Router, type IRouter } from "express";
import { db, messagesTable } from "@workspace/db";
import { SubmitMessageBody } from "@workspace/api-zod";
import { desc, eq } from "drizzle-orm";

const router: IRouter = Router();

router.post("/messages", async (req, res) => {
  const parsed = SubmitMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { name, email, phone, service, message, estimatedPrice, messageType } = parsed.data;

  const [newMessage] = await db
    .insert(messagesTable)
    .values({ name, email, phone, service, message, estimatedPrice, messageType })
    .returning();

  res.status(201).json({
    ...newMessage,
    createdAt: newMessage.createdAt.toISOString(),
  });
});

const ADMIN_TOKEN = "cs_admin_token_secure_2024";

router.get("/admin/messages", async (req, res) => {
  const { token } = req.query;
  if (token !== ADMIN_TOKEN) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const messages = await db
    .select()
    .from(messagesTable)
    .orderBy(desc(messagesTable.createdAt));

  res.json(messages.map(m => ({ ...m, createdAt: m.createdAt.toISOString() })));
});

router.delete("/admin/messages/:id", async (req, res) => {
  const { token } = req.query;
  if (token !== ADMIN_TOKEN) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  await db.delete(messagesTable).where(eq(messagesTable.id, id));
  res.json({ success: true, message: "Message deleted" });
});

export default router;
