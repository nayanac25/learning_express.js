const express=require("express");

const app=express();

// built in middleware - to serve static files
// app.use() method is used for this

app.use(express.static('public/'))

// routes
app.get("/",(req,res)=>{
    res.send("<h1>This is Home page</h1>");
})

// importing image and css file use of built in middleware
app.get("/about",(req,res)=>{
    res.send(`

        <link rel="stylesheet" href="style.css">
        <h1>Welcome to ExpressJS Midddleware</h1>

        <img src='mango.jfif'></img>
        `);
});

// fallback routing with middleware
app.use((req,res)=>{
    res.send("Page Not Found")
});


const PORT=3000;
const HOST="127.0.0.1";

app.listen(PORT,HOST,()=>{
    console.log(`Server is up on http://${HOST}:${PORT}`);
});
