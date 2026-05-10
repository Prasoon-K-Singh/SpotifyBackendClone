import { Router } from "express";
import * as musicController from "../controllers/music.controller.js";
import multer from "multer";
import { authArtist, authUser } from "../middlewares/auth.middleware.js";

const upload = multer({
  storage: multer.memoryStorage(),
});

const musicRouters = Router();

musicRouters.post(
  "/upload",
  authArtist,
  upload.single("music"),
  musicController.createMusic,
);

musicRouters.post("/album", authArtist, musicController.createAlbum);

musicRouters.get("/", authUser, musicController.getAllMusic);

musicRouters.get("/albums/", authUser, musicController.getAllAlbums);

musicRouters.get("/albums/:albumId", authUser, musicController.getAlbumById);

export default musicRouters;
