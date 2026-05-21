import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import * as trpcExpress from "@trpc/server/adapters/express";
import {authRouter,msgRouter, AppRouter } from "./trpc/routers/auth.router.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(
  "/trpc",
  trpcExpress.createExpressMiddleware({
    router: msgRouter,
  })
);

// app.get("/", (req, res) => {
//     res.send("Hello from APIvhgjhkhj");
// });

app.listen(process.env.API_PORT, () => {
    console.log(`API listening on port ${process.env.API_PORT}`);
});