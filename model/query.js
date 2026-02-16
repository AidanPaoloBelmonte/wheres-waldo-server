import { prisma } from "../lib/prisma.js";

async function getImage(id) {
  const image = prisma.image.findFirstOrThrow({
    where: {
      id: id,
    },
  });

  return image;
}

async function checkAnswer(imageID, characterID, x, y) {
  const answer = prisma.mark.findFirstOrThrow({
    where: {
      image: {
        connect: {
          id: imageID,
        },
      },
      character: {
        connect: {
          id: characterID,
        },
      },
    },
    include: {
      character: true,
    },
  });

  if (!answer) {
    return false;
  }

  const distance = Math.sqrt(
    Math.pow(answer.positionX - x, 2),
    Math.pow(answer.PositionY - y, 2),
  );

  if (Math.abs(distance) >= 0.05) return false;
  return answer;
}

export default {
  getImage,
  checkAnswer,
};
