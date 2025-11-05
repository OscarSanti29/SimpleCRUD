const express = require("express");
const mongoose = require("mongoose");
const productRoute = require("./routes/product.route");
const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: false }));

app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello from API server 3000");
});

mongoose
  .connect(
    "mongodb+srv://osantiesteban92_db_user:P4yKdE95ifuGkvwF@backenddb.g3yiskl.mongodb.net/Firstapi?appName=BackendDB"
  )
  .then(() => {
    console.log("Connected to database");
    app.listen(3000, () => {
      console.log("Project is running on 3000");
    });
  })
  .catch(() => {
    console.log("Connectino failed");
  });
