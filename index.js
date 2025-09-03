require("dotenv").config()
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser")
const Contact_Route = require("./Routes/Contact_Route.js")
const app = express();

app.use(express.json());
app.use(bodyParser.json());
app.use(cors({
    origin:process.env.FRONTEND_URL,
    methods:"POST",
    credentials:true
}));

app.use("/api",Contact_Route);

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB is connected"))
.catch((err)=>console.log(err.message))

const PORT = process.env.PORT || 8000

app.listen(PORT, ()=>{
    console.log(`Server started at Port : ${PORT}`)
})