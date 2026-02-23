import { Router } from "express";

import ldbCon from "../controllers/leaderboardController.js";

const ldbRouter = Router();

ldbRouter.get("/", ldbCon.get);

export default ldbRouter;
