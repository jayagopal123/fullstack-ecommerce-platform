
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();


mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("database connected");

    const app = require("./src/app");
    app.listen(3000, () => {
      console.log("server working port number", 3000);
    });
  })
  .catch((err) => {
    console.error("DB ERROR:", err.message);
  });
