import { v2 as Cloudinary } from "cloudinary";

import query from "../model/query.js";

async function get(req, res) {
  const image = await query.getImage(1);
  if (!image)
    res.status(500).json({ message: "Requested image does not exist." });

  if (req?.session) {
    req.session.imageID = image.id;
    req.session.characters = image.characters;
    req.session.progress = 0;
  }

  res.status(200).json({ image });
}

async function put(req, res) {
  req.session.startTime = performance.now();

  res.status(200).json({ message: "OK" });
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
  if (req?.session?.imageID) next();
  else {
    return res.status(401).json({
      message: "Must be in a valid session to access this route",
    });
  }
}

export default {
  get,
  put,
  post,
  validate,
};
