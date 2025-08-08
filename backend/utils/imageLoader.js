const jimp = require("jimp");

async function readImage() {
  const image = await jimp.Jimp.read("assets/images/boy.png");

  return image;
}

module.exports = readImage;
