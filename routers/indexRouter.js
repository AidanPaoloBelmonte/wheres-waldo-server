import { Router } from "express";

import idxCon from "../controllers/indexController.js";
import playRouter from "./playRouter.js";
import regRouter from "./registerRouter.js";

const indexRouter = Router();

indexRouter.get("/", idxCon.get);
indexRouter.use("/play", playRouter);
indexRouter.use("/register", regRouter);
indexRouter.all("/{*lost}", idxCon.getLost);

export default indexRouter;
