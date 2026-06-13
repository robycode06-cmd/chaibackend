require('dotenv').config()
const express = require('express'); // it is same as import express from 'express' ab express hai meri app kai pas

const app = express(); //app kai andr ek function le liye express

const port = 4000;//hamare pas bhot sare ports hote hai inme sai kafi ports free bhi hote hai 3000 port pr listen kr lo

app.get('/', (req, res) => { //app aap kya kro ki jo '/' route hai waha pr listen kro agr koi bhi req aati hai toh apan response mai send kr denge hello world
  res.send('Hello World!');
});

app.get('/twitter',(req,res)=>{
    res.send('suraypratap')
})
app.get('/login',(req,res)=>{
    res.send('<h1>Plz login at chai aur code</h1>')
})

app.get('/youtube',(req,res)=>{
    res.send('<h2>Chai aur Code</h2>')
})
app.listen(process.env.PORT, () => {//ab kyuki app express sai bana hai toh express ki sari functionality app mai aa jati hai
  console.log(`Example app listening on port ${process.env.PORT}`);
});