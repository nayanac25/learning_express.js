const express=require("express");
const url=require("url");

const app=express();

const HOST="127.0.0.1"
const PORT=5000;

app.get("/",(req,res)=>{
    res.render("usersignup.ejs")
});

app.get("/saveform", (req,res)=>{
    let result = url.parse(req.url,true);
    console.log(result);
    res.render("userdata.ejs", { data: result.query });
});

app.listen(PORT,HOST,(req,res) => {
    console.log(`Server is up on http://${HOST}:${PORT}`);
});
