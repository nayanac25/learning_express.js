const express=require("express");

const app=express();

const HOST='127.0.0.1'
const PORT=3000;

app.use(express.static('public/'));

app.get('/', (req, res) => {
  res.send('Hello, I am Nayana!');
});

//fallback routing
app.use((req,res)=>{
    res.send("404 Not Found");
});

app.listen(PORT, HOST, () => {
  console.log(`Server is up on http://${HOST}:${PORT}`);
});
