import express from "express";
import cors from "cors";
import logger from "morgan";
import { router } from "./router/index.js";
export const app = express();
app.use(express.json());
app.use(cors());
app.use(logger("dev"));
app.use("/", router);
//# sourceMappingURL=app.js.map