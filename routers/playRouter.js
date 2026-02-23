import { Router } from "express";

import playCon from "../controllers/playController.js";
import validate from "../controllers/validationController.js";

const playRouter = Router();

playRouter.get("/", playCon.get);
playRouter.put("/", validate.session, playCon.put);
playRouter.post("/", validate.session, playCon.post);

export default playRouter;
