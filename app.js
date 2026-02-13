import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";

import indexRouter from "./routers/indexRouter.js";

dotenv.config();

const app = express();

// Allow access of form data in the request body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Parse Cookies for easy access by subroutes
app.use(cookieParser());

// Handle Routes
const origins = process.env.ORIGINS.split(",");
app.use(cors({ origin: origins, credentials: true }));
app.use("/", indexRouter);

// Start Server
const PORT = process.env.PORT | 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }

  console.log(`Starting Application. Listening on port ${PORT}`);
});
