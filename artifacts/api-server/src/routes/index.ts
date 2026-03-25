import { Router, type IRouter } from "express";
import healthRouter from "./health";
import messagesRouter from "./messages";
import adminRouter from "./admin";
import paymentsRouter from "./payments";

const router: IRouter = Router();

router.use(healthRouter);
router.use(messagesRouter);
router.use(adminRouter);
router.use(paymentsRouter);

export default router;
