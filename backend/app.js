const express = require("express");

const stegoRoutes = require("./routes/routes");

const app = express();
const PORT = 3000;

app.use(stegoRoutes);

app.listen(PORT, (error) => {
  if (!error) {
    console.log(`Server running on port ${PORT}`);
  } else {
    console.error(error.message);
  }
});
