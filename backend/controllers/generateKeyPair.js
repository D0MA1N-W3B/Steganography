const forge = require("node-forge");

const rsa = forge.pki.rsa;
exports.generateKeys = (req, res) => {
  const keypairs = rsa.generateKeyPair({ bits: 2048 });

  return {
    privateKey: keypairs.privateKey,
    publicKey: keypairs.publicKey,
  };
};
