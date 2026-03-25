import { Router, Request, Response } from "express";
import { db } from "@workspace/db";
import { paymentsTable, insertPaymentSchema } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { desc } from "drizzle-orm";

const router = Router();
const ADMIN_TOKEN = "cs_admin_token_secure_2024";

router.post("/payments", async (req: Request, res: Response) => {
  const parsed = insertPaymentSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Validation error", details: parsed.error.flatten() });
  }
  const [payment] = await db.insert(paymentsTable).values(parsed.data).returning();
  return res.status(201).json(payment);
});

router.get("/admin/payments", async (req: Request, res: Response) => {
  if (req.query.token !== ADMIN_TOKEN) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const payments = await db.select().from(paymentsTable).orderBy(desc(paymentsTable.createdAt));
  return res.json(payments);
});

router.patch("/admin/payments/:id", async (req: Request, res: Response) => {
  if (req.query.token !== ADMIN_TOKEN) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const id = parseInt(req.params.id);
  const { status } = req.body;
  if (!["pending", "confirmed", "rejected"].includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  const [payment] = await db.update(paymentsTable).set({ status }).where(eq(paymentsTable.id, id)).returning();
  return res.json(payment);
});

router.delete("/admin/payments/:id", async (req: Request, res: Response) => {
  if (req.query.token !== ADMIN_TOKEN) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const id = parseInt(req.params.id);
  await db.delete(paymentsTable).where(eq(paymentsTable.id, id));
  return res.json({ success: true, message: "Payment deleted" });
});

export default router;
