// convert text string to binary
function toBinary(encryptedMessage) {
  let binaryMessage = "";

  for (let i = 0; i < encryptedMessage.length; i++) {
    const binaryCharCode = encryptedMessage
      .charCodeAt(i)
      .toString(2)
      .padStart(8, "0");
    binaryMessage += binaryCharCode;
  }
  return binaryMessage;
}

module.exports = toBinary;
