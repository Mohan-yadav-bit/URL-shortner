/*const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path")
require("dotenv").config();

const urlRoutes = require("./routes/urlRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", urlRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));*/


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const urlRoutes = require("./routes/urlRoutes");

const app = express();

/* middleware */
app.use(cors());
app.use(express.json());

/* ✅ serve frontend static files */
app.use(express.static(path.join(__dirname, "public")));

/* ✅ api routes */
app.use("/", urlRoutes);

/* ✅ homepage route */
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

/* mongodb connect */
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* start server */
app.listen(5000, () => console.log("Server running on port 5000"));