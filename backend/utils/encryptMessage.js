const forge = require("node-forge");
const toBinary = require("../utils/toBinary");

let message = "";

async function encryptMessage(message, publicKey) {
  const encryptedMessage = publicKey.encrypt(message, "RSA-OAEP");

  message += toBinary(forge.util.encode64(encryptedMessage));

  return toBinary(forge.util.encode64(encryptedMessage));
}

module.exports = { encryptMessage, message };
