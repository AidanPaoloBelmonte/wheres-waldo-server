import { prisma } from "../lib/prisma.js";

async function createCharacters() {
  console.log("Creating Character Entries...");
  await prisma.character.createMany({
    data: [
      { name: "Waldo" },
      { name: "Woof" },
      { name: "Wenda" },
      { name: "Wizard Whiteboard" },
      { name: "Odlaw" },
    ],
    skipDuplicates: true,
  });
}

async function createImage() {
  // await prisma.image.create({
  //   data: {
  //     name: "test",
  //     url: "www.example.org",
  //     characters: {
  //       connect: [{ id: 1 }, { id: 5 }],
  //     },
  //   },
  //   include: {
  //     characters: true,
  //   },
  // });

  console.log("Creating Image Entry...");
  const data = {
    name: "Pop Top Mountains",
    url: "https://res.cloudinary.com/dyqefk8n5/image/upload/v1771220272/waldo-level_zph8ei.webp",
    characters: {
      connect: [{ id: 1 }, { id: 3 }, { id: 4 }, { id: 5 }],
    },
    marks: {
      createMany: {
        data: [
          {
            characterID: 1,
            positionX: 0.86,
            positionY: 0.74,
          },
          {
            characterID: 3,
            positionX: 0.49,
            positionY: 0.43,
          },
          {
            characterID: 4,
            positionX: 0.07,
            positionY: 0.76,
          },
          {
            characterID: 5,
            positionX: 0.32,
            positionY: 0.64,
          },
        ],
      },
    },
  };

  try {
    await prisma.image.create({
      data,
      include: {
        characters: true,
        marks: true,
      },
    });
  } catch (e) {
    console.error(e);
  }
}

await createCharacters();
await createImage();
