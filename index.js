const express=require("express")
const app=express()

 app.get('/' ,(req,res)=>{
res.send("<h1>Hello expressJs</h1>")
})

PORT =3000
HOST='127.0.0.1'

app.listen(HOST,PORT,()=>{
    console.log(`server successfully..http://${HOST}:${PORT}`);
})