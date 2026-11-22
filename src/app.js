import express from "express";
import cookieParser from "cookie-parser";
import authRouters from "./routes/auth.route.js";
import musicRouters from "./routes/music.route.js";
import cors from "cors";

const app = express();

app.use(express.json()); //to get data in req.body
app.use(cookieParser()); //to set and get data from cookies

app.use(
  cors({
    origin: ["http://localhost:5173", "https://sonora-client-brown.vercel.app"],
    credentials: true,
  }),
);

app.use("/api/auth", authRouters);
app.use("/api/music", musicRouters);

export default app;
