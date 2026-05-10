import express from "express";
import cookieParser from "cookie-parser";
import authRouters from "./routes/auth.route.js";
import musicRouters from "./routes/music.route.js";

const app = express();

app.use(express.json()); //to get data in req.body
app.use(cookieParser()); //to set and get data from cookies

app.use("/api/auth", authRouters);
app.use("/api/music", musicRouters);

export default app;
