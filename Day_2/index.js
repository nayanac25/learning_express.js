const express = require("express");

const app = express();

const PORT = 3000;
const HOST = "127.0.0.1";

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Document</title>
            <style>
            *{
            margin:0;
            padding:0;
            box-sizing:border-box;
            }
            body{
                background: linear-gradient(to right, #c2c2c5, #92929b, #747477);
                color: white;

            }
            .navbar {
                    background-color: #dedede;
                    color: white;
                    text-shadow: 1px 1px 2px black;
                    padding: 18px;
                    display: flex;
                }
                .nav-links {
                    list-style: none;
                    display: flex;
                    justify-content: space-around;
                    margin-left: auto;
                }
                .nav-links li {
                     margin: 0 10px;
                }
                .nav-links a {
                     text-decoration: none;
                     color: white;
                }     
                nav{
                    display: flex;
                    align-items: center;
                    width: 100%;
                    margin: 4px;

                    }
            </style>
        </head>
        <body>

        <div class="navbar">
        <nav>
        <h1>My Portfolio</h1>
        <ul class="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/contact">Contact</a></li>
        </ul>
        </nav>
        </div>

        <div class="content">
        <section style="padding: 40px 20px;">
      <h1 style="font-size: 40px; margin-bottom: 10px;">
        Hi, I'm <span style="color: #00d4ff;">Nayana Chafekar</span>
      </h1>
      <p style="font-size: 18px; margin-bottom: 20px;">
        A passionate Web Developer building modern and responsive websites.
      </p>
      
      <a href="/projects" 
         style="padding: 10px 20px; background: #00d4ff; color: black; text-decoration: none; border-radius: 5px;">
         View My Work
      </a>
    </section>

    <section style="padding: 40px 20px; background: rgba(255, 255, 255, 0.1); border-radius: 10px; margin-auto; max-width: 600px;">
      <h2 style="margin-bottom: 15px;">🚀 Skills</h2>
      <p>HTML, CSS, JavaScript, Node.js, Express</p>
    </section>

    <section style="padding: 40px 20px;">
      <h2 style="margin-bottom: 15px;">📌 About Me</h2>
      <p>
        I am a dedicated developer who loves creating clean UI and solving real-world problems.
        Currently learning backend and full-stack development.
      </p>
    </section>

    <section style="padding: 40px 20px;">
      <h2 style="margin-bottom: 15px;">📬 Get In Touch</h2>
      <p>If you’d like to work together, feel free to contact me.</p>
      <a href="/contact" 
         style="padding: 8px 18px; background: white; color: black; text-decoration: none; border-radius: 5px;">
         Contact Me
      </a>
    </section>
        </div>
    
    

  `);
});

app.get("/about", (req, res) => {
  res.send(`<div style="text-align:center">
        <h2>About Us Page</h2>
        <p>Learn more about our company.</p>
        </div>`);
});

app.get("/contact", (req, res) => {
  res.send(`<div style="text-align:center">
        <h2>Contact Us Page</h2>
        <p>Get in touch with us.</p>
        </div>`);
});

app.get("/projects", (req, res) => {
  res.send(`<div style="text-align:center">
        <h2>My Projects</h2>
        <p>Check out some of my recent projects.</p>
        </div>`);
});

app.listen(PORT, HOST, () => {
  console.log(`Server is up on http://${HOST}:${PORT}`);
});
