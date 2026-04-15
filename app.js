const express=require('express');
const app=express();
app.use(express.json());

let users=[];
let wallet={};

app.post('/api/register',(req,res)=>{
users.push(req.body);
res.json({msg:'registered'});
});

app.post('/api/login',(req,res)=>{
res.json({token:'demo-token'});
});

app.get('/api/games',(req,res)=>{
res.json([{name:'Spin'},{name:'Dice'},{name:'Crash'}]);
});

app.post('/api/wallet/add',(req,res)=>{
const {user,amount}=req.body;
wallet[user]=(wallet[user]||0)+amount;
res.json(wallet[user]);
});

app.listen(5000,()=>console.log('Ultimate server running'));
