import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import urlRoute from "./routes/url.route.js"
import { redirectUrl } from "./controllers/url.controller.js";
import { connectDB } from "./lib/db.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api/url", urlRoute);

app.get("/:code", redirectUrl);

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
  connectDB();
});
gir