import express from "express";
import helmet from "helmet";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(helmet());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "Ok" });
});

app.use(errorHandler);
export default app;
