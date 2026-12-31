import express from "express"
const app=express();
const PORT=8080;

app.use(express.json());

let requestCount=0;
function reqIncrease(req,res,next){
    requestCount++;
    console.log(requestCount);
    next();
}

function sumHandler(req,res){
    const a= parseInt(req.body.a);
    const b= parseInt(req.body.b);

    res.json({
        answer:a+b,
    })
}

app.get("/sum",reqIncrease,sumHandler);



app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:&{PORT}`)
})