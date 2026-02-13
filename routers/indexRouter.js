import { Router } from "express";

import idxCon from "../controllers/indexController.js";
import playRouter from "./playRouter.js";

const indexRouter = Router();

indexRouter.get("/", idxCon.get);
indexRouter.use("/play", playRouter);
indexRouter.all("/{*lost}", idxCon.getLost);

export default indexRouter;
