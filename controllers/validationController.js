import { body } from "express-validator";

const userDetails = [
  body("name")
    .escape()
    .notEmpty()
    .withMessage()
    .isLength({ min: 3, max: 32 })
    .withMessage("Name must be between 3 and 32 characters long.")
    .matches(/^\w+$/)
    .withMessage("Name must not contains spaces or special characters."),
];

async function session(req, res, next) {
  if (req?.session?.imageID) next();
  else {
    return res.status(401).json({
      message: "Must be in a valid session to access this route",
    });
  }
}

export default {
  userDetails,
  session,
};
