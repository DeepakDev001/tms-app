require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");   
const routes = require("../routes/index");

const app = express();
const port = process.env.API_PORT || 8085;

app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: "50mb" }));
app.use(cors());
app.use(morgan("tiny"));

// database connection
require("./database");

app.use("/api", routes);

app.listen(port, () => {
    console.log(`API is running on http://localhost:${port}`);
});
