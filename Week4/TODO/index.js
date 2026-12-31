const fs=require('fs');
const express=require('express');
const app=express();
const PORT=3000;

let todos=[];
app.use(express.json()); //to parse incoming JSON data

app.post('/',(req,res)=>{
   const todo=req.body;
   todos.push(todo);

   res.status(201).json({message:`Todo added successfully`,todo});
})

app.get('/',(req,res)=>{
    res.status(200).json({todos});
})




app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})