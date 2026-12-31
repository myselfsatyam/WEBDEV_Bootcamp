import express from "express";
const app=express();
const PORT=8080;

app.use(express.json());
app.use(cors()); 



app.post("/sum",(req,res)=>{
    const a=parseInt(req.body.a);
    const b=parseInt(req.body.b);

    res.json({
        answer:a+b
    })

});




app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:&{PORT}`)
})