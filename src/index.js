import express from "express";
import { dbConnection } from "./DB/db.connection.js";
import bookController from "./Modules/books/book.controller.js";
import logController from "./Modules/logs/log.controller.js";

const app=express();
app.use(express.json());
dbConnection()


app.use('/book',bookController);
app.use('/log',logController);











app.use((req,res,next)=>{
    res.status(404).json({
        message:"Router not found"
    })
});

app.use((err,req,res,next)=>{
    console.log(err);
    res.status(500).json({
        message:"Something went wrong"})

});

const port=3000;
app.listen(port,()=>  console.log('Server running on port 3000')

);