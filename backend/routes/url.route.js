import express from "express";
import { shortenUrl, getAllUrls, deleteUrl } from "../controllers/url.controller.js";

const router = express.Router();

router.post("/shorten", shortenUrl);
router.get("/", getAllUrls);
router.delete("/:id", deleteUrl);

export default router;