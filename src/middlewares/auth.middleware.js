import jwt from "jsonwebtoken";
import config from "../config/config.js";

async function authArtist(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);

    if (decoded.role !== "artist") {
      return res
        .status(403)
        .json({ message: "You don't have access to create an album" });
    }

    req.user = decoded;

    next();
  } catch (err) {
    console.log("catch error", err);

    return res.status(401).json({ message: "Unauthorized" });
  }
}

async function authUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);

    if (decoded.role !== "user" && decoded.role !== "artist") {
      return res.status(403).json({ message: "You don't have access" });
    }

    req.user = decoded;

    next();
  } catch (err) {
    console.log("catch error", err);

    return res.status(401).json({ message: "Unauthorized" });
  }
}

export { authArtist, authUser };
