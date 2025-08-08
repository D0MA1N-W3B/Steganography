const forge = require("node-forge");
const toBase64 = require("./toBase64");

function decryptMessage(privateKey, encryptedMessage) {
  const base64Message = toBase64(encryptedMessage);

  const decodedBase64Message = forge.util.decode64(base64Message);

  const decryptedMessage = privateKey.decrypt(decodedBase64Message, "RSA-OAEP");

  return decryptedMessage;
}

module.exports = { decryptMessage };
