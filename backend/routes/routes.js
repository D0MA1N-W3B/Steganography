const express = require("express");

const keyPairController = require("../controllers/generateKeyPair");
const encodeController = require("../controllers/encode");
const decodeController = require("../controllers/decode");

const router = express.Router();

router.get("/", (req, res) => {
  res.send("welcome to the steganography app.");
});

// router.get("/generate", keyPairController.generateKeys);

router.post("/encode", encodeController.encode);

router.post("/decode", decodeController.decode);

module.exports = router;
