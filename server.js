const dotenv = require("dotenv")
dotenv.config({
    path: './.env'
})
const express = require("express");
const cors = require("cors");

const app = express();

app.use(
  cors({
    origin: true,
  })
);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
// app.set("views","views");

app.get("/",(req,res)=>{
    res.render("admin/add_doctor");
})
app.listen(process.env.PORT, () => {
    console.log(
        "Server is Successfully Running, http://localhost:" + process.env.PORT
      );
})
