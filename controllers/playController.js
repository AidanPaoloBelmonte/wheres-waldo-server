import { v2 as Cloudinary } from "cloudinary";

import query from "../model/query.js";

async function get(req, res) {
  const image = query.getImage(req?.id);
  if (!image)
    res.status(500).json({ message: "Requested image does not exist." });

  res.cookie("imageID", image.id, {
    maxAge: process.env?.TOKEN_DURATION | (7 * 24 * 60 * 60 * 1000),
    secure: true,
    httpOnly: true,
    sameSite: "strict",
  });

  res.status(200).json({ image });
}

async function post(req, res) {
  const { imageID = -1 } = req?.session;
  const { index = -1, x = 0, y = 0 } = req.body;

  try {
    const result = await query.checkAnswer(imageID, index, x, y);
    res.status(200).json({ result });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Failed to check answer." });
  }
}

async function validate(req, res, next) {
  if (req?.cookies?.imageID) next();
  else {
    return res.status(401).json({
      message: "Must be in a valid session to access this route",
    });
  }
}

export default {
  get,
  post,
  validate,
};
