const express = require("express");

const app = express();
const port = 5000;

app.get('/', (req, res) => {
  res.send('Hello World !');
});
app.get('/home',(req,res)=> {
    res.send(`Radhe Radhe`);
})

app.listen(port, () => {
  console.log(`Hi I am Subhadip Samanta ${port}`);
  console.log(`https://localhost:5000/`);
});
