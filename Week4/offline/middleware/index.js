const express = require('express');
const app = express();
const port=3000;

app.use(express.json());

//function to check age>=14
function oldEnough(age){
    if(age>=14) return true;
    else return false;
}


//middleware to perform this
function checkAgeMiddleware(req,res,next){
    const age=req.query.age;
    if(age>=14) next();
    else res.status(402).json({
        message:"You are not old enough to ride"
    })
}

app.get('/ride1',checkAgeMiddleware,(req,res)=>{
    res.status(200).json({
        message:"You have successfully ridden ride 1"
    });
});




// app.get('/ride1',(req,res)=>{
//     const age=req.query.age;
//     if(oldEnough(age)){
//         res.status(200).json({
//             message:"You have successfully ridden ride 1"
//         })    
//     } else {
//         res.status(402).json({
//             message:"You are not old enough to ride"
//         })
//     }
// })


app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})






