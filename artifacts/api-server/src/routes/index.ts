import { Router, type IRouter } from "express";
import healthRouter from "./health";
import messagesRouter from "./messages";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(messagesRouter);
router.use(adminRouter);

export default router;
