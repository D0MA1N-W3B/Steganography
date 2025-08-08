const forge = require("node-forge");
const fs = require("fs");
const path = require("path");

const userMessage = require("../models/message");
const readImage = require("../utils/imageLoader");
const encodeImage = require("../utils/encodeImage");
const encryption = require("../utils/encryptMessage");
const crypto = require("node:crypto");

const message = userMessage;
const keyDir = path.join(__dirname, "..", "assets", "keys");

const rsa = forge.pki.rsa;

// const messageId = crypto.randomBytes(4).toString("hex");
// on the frontend, messageId will be used to filter keys by everyone

exports.encode = async (req, res) => {
  //generate encrytion and decryption keys
  const keypairs = rsa.generateKeyPair({ bits: 2048 });

  const publicKeyToPem = forge.pki.publicKeyToPem(keypairs.publicKey);
  const privateKeyToPem = forge.pki.privateKeyToPem(keypairs.privateKey);

  //save keys to disk
  fs.writeFileSync(`${keyDir}/public.pem`, publicKeyToPem);
  fs.writeFileSync(`${keyDir}/private.pem`, privateKeyToPem);

  const encryptedMessage = await encryption.encryptMessage(
    message,
    keypairs.publicKey
  );

  //   save encrypted message
  fs.writeFileSync(`${keyDir}/encryptedMessage.txt`, encryptedMessage);

  //Image Encoding
  const image = await readImage();

  encodeImage(image, encryptedMessage);

  res.json({
    message: encryptedMessage,
  });
};
