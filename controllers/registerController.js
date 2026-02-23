import query from "../model/query.js";

async function get(req, res) {
  const scores = query.getScores();

  if (!scores) {
    return res.status(500).send();
  }

  return res.status(200).json(scores);
}

async function post(req, res) {
  const { finalTime = 18144000000, imageID = 0 } = req?.session;
  const { name = "ANONYMOUS" } = req.body;

  try {
    query.registerScore(name, parseInt(finalTime), imageID);

    return res.status(200).json({ message: "Registration Successful!" });
  } catch (e) {
    console.error(e);
    return res.status(500).send();
  }
}

export default {
  get,
  post,
};
