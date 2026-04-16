const express=require ("express");

const app=express();

const PORT=3000;
const HOST="127.0.0.1";

app.get("/",(req,res)=>{
    res.send(`<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Document</title>
        </head>
        <body>

        <nav style="background-color: #636363; color: white; padding: 2px; display: flex; justify-content: space-between; align-items: center;">
        <h1>My Portfolio</h1>
        <ul style="list-style: none; display: flex; gap: 20px;">
            <li style="margin: 0 10px;"><a href="/" style="text-decoration: none; color: white;">Home</a></li>
            <li style="margin: 0 10px;"><a href="/about" style="text-decoration: none; color: white;">About</a></li>
            <li style="margin: 0 10px;"><a href="/contact" style="text-decoration: none; color: white;">Contact</a></li>
            <li style="margin: 0 10px;"><a href="/projects" style="text-decoration: none; color: white;">Projects</a></li>

        </ul>
        </nav>

        <div style="padding: 20px; text-align: center;">
            <h2>Welcome to My Portfolio</h2>
            <p>This is the home page of my portfolio website. Here you can find information about me, my projects, and how to contact me.</p>
        </div>


        </body>
        </html>`);
});


app.get("/",(req,res)=>{
    res.send(`<h2>This is Home Page</h2>
        <p>Learn more about our company.</p>`);
});

app.get("/about",(req,res)=>{
    res.send(`<div style="text-align:center">
        <h2>About Us Page</h2>
        <p>Learn more about our company.</p>
        </div>`);
});

app.get("/contact",(req,res)=>{
    res.send(`<div style="text-align:center">
        <h2>Contact Us Page</h2>
        <p>Get in touch with us.</p>
        </div>`)
});

app.get("/projects",(req,res)=>{
    res.send(`<div style="text-align:center">
        <h2>My Projects</h2>
        <p>Check out some of my recent projects.</p>
        </div>`)
});


app.listen(PORT,HOST,()=>{
    console.log(`Server is up on http://${HOST}:${PORT}`);
});