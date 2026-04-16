const express=require("express");

const app=express();
app.get("/",(req,res)=>{
    res.send("<h1>This is Home page</h1>");
})

app.get("/about",(req,res)=>{
    res.send("<h1>This is About page</h1>");
});

app.get(404,(req,res)=>{
    res.send("<h1>Page Not Found</h1>")
})


const PORT=3000;
const HOST="127.0.0.1";

app.listen(PORT,HOST,()=>{
    console.log(`Server is up on http://${HOST}:${PORT}`);
});