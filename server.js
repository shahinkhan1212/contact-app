const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// LOCAL MONGODB CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/contactDB")
.then(() => console.log("Local MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));


// ROUTES
app.use("/auth", require("./routes/auth"));
app.use("/contacts", require("./routes/contact"));


// SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

