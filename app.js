import express from "express";
import session from "express-session";
import { PrismaSessionStore } from "@quixo3/prisma-session-store";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";

import { prisma } from "./lib/prisma.js";

import indexRouter from "./routers/indexRouter.js";

dotenv.config();

const app = express();

// Allow access of form data in the request body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Parse Cookies for easy access by subroutes
app.use(cookieParser());

// Initialize Sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: true,
    saveUninitialized: true,
    store: new PrismaSessionStore(prisma, {
      checkPeriod: 2 * 60 * 1000,
      dbRecordIdIsSessionId: true,
      dbRecordIdFunction: undefined,
    }),
  }),
);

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
