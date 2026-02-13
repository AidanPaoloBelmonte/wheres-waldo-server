import { Router } from "express";

import idxCon from "../controllers/indexController.js";

const indexRouter = Router();

indexRouter.get("/", idxCon.get);
indexRouter.all("/{*lost}", idxCon.getLost);

export default indexRouter;
