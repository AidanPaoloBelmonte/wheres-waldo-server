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
    });
  } catch (e) {
    if (e.code == "P2025") return false;

    throw new Error(e);
  }

  if (!answer) {
    return false;
  }

  // Check if within acceptable distance
  if (Math.abs(answer.positionX - parseFloat(x)) > answer.rangeX) {
    return false;
  }

  if (Math.abs(answer.positionY - parseFloat(y)) > answer.rangeY) {
    return false;
  }

  return answer;
}

async function getScores() {
  return prisma.score.findMany({
    orderBy: {
      time: "asc",
    },
  });
}

async function registerScore(name, time, imageID) {
  await prisma.score.create({
    data: {
      name,
      time,
      imageID: parseInt(imageID),
    },
  });
}

export default {
  getImage,
  checkAnswer,
  getScores,
  registerScore,
};
