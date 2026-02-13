import { Router } from "express";

import playCon from "../controllers/playController.js";

const playRouter = Router();

playRouter.get("/", playCon.get);
playRouter.post("/", playCon.validate, playCon.post);

export default playRouter;
