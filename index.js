const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api", require("./routes"));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
