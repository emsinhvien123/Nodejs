const express = require("express");
const viewEngine = require("./config/viewEngine");
const initWebRoutes = require("./route/web");
const connectDB = require("./config/connectDB");

const { config } = require("dotenv");
require('dotenv').config();


let app = express();

//config app

app.use(express.json());
app.use(express.urlencoded({ extended: true }))

viewEngine(app);
initWebRoutes(app);

connectDB();

let port = process.env.PORT || 7878;
app.listen(port, () => {
    console.log("Day la backend tren cong" + port)
})