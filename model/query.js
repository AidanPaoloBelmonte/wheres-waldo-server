import { prisma } from "../lib/prisma.js";

async function getImage(id) {
  const image = prisma.image.findFirstOrThrow({
    where: {
      id: id,
    },
    include: {
      characters: {
        omit: {
          imageId: true,
        },
      },
    },
  });

  return image;
}

async function checkAnswer(imageID, characterID, x, y) {
  let answer = {};
  try {
    answer = await prisma.mark.findFirstOrThrow({
      where: {
        imageID: parseInt(imageID),
        characterID: parseInt(characterID),
      },
      include: {
        character: true,
      },
    });
  } catch (e) {
    if (e.code == "P2025") return false;

    throw new Error(e);
  }

  if (!answer) {
    return false;
  }

  const distance = Math.sqrt(
    Math.pow(answer.positionX - parseFloat(x), 2),
    Math.pow(answer.positionY - parseFloat(y), 2),
  );

  if (Math.abs(distance) >= 0.05) return false;
  return answer;
}

export default {
  getImage,
  checkAnswer,
};
