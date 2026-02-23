import query from "../model/query.js";

async function get(req, res) {
  const scores = await query.getScores();

  if (!scores) {
    return res.status(500).send();
  }

  return res.status(200).json({ scores });
}

export default {
  get,
};
