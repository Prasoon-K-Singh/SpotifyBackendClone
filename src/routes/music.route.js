import { Router } from "express";
import * as musicController from "../controllers/music.controller.js";
import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
});

const musicRouters = Router();

musicRouters.post(
  "/upload",
  upload.single("music"),
  musicController.createMusic,
);

export default musicRouters;
