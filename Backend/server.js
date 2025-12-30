
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const todoRoutes = require("./routes/todoRoutes")

const app = express();

app.use(cors());
app.use(express.json());


app.use("/todos", todoRoutes);


mongoose
  .connect("mongodb://localhost:27017/todoapp")
  .then(() => {
    console.log("connected");
    app.listen(5000, () => console.log("Server running on port 5000"))
  })
  .catch(err => console.log(err));