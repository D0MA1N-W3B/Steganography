function toBase64(binaryStr) {
  let base64Chars = "";

  // get the character bytes from the bit string and find their base64 characters
  for (let i = 0; i < binaryStr.length; i += 8) {
    const byte = binaryStr.slice(i, i + 8);
    const charCode = parseInt(byte, 2);
    base64Chars += String.fromCharCode(charCode);
  }

  return base64Chars;
}

module.exports = toBase64;
