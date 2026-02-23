import { Router } from "express";

import regCon from "../controllers/registerController.js";
import validate from "../controllers/validationController.js";

const regRouter = Router();

regRouter.get("/", regCon.get);
regRouter.post("/", validate.session, validate.userDetails, regCon.post);

export default regRouter;
