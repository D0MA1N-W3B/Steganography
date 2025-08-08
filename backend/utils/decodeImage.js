const jimp = require("jimp");
const decryption = require("../utils/decryptmessage");

async function decodeImage(image, messageBitsLength, privateKey, message) {
  const pixel = image.bitmap.data;
  const width = image.bitmap.width;
  const height = image.bitmap.height;

  const bits = [];

  image.scan(0, 0, width, height, (x, y, idx) => {
    if (bits.length >= messageBitsLength) {
      return;
    }

    //red channel
    bits.push(pixel[idx + 0] & 1);
    if (bits.length >= messageBitsLength) {
      return;
    }

    //gree channel
    bits.push(pixel[idx + 1] & 1);
    if (bits.length >= messageBitsLength) {
      return;
    }

    //blue channel
    bits.push(pixel[idx + 2] & 1);
    if (bits.length >= messageBitsLength) {
      return;
    }
  });

  const encryptedBits = bits.join("");

  //decrypt encoded text
  const decryptedText = decryption.decryptMessage(privateKey, encryptedBits);

  return decryptedText;
}

module.exports = decodeImage;
