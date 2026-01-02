import express from 'express';
import cors from "cors";
import {config } from "dotenv"
import Rter from "./src/routes/Notes.mjs";
import ConnectDB from './src/config/MDB.mjs';
import path from "path";

config({ path: ".env" });

const app = express()
app.use(cors());
const PORT = process.env.PORT;

app.use('/api/notes',Rter);
app.use(express.json());

const __dirname = path.resolve()

ConnectDB().then(()=>{
    
    app.listen(PORT,()=>{
        console.log(`Server is running ....${PORT}`)
    })

})




if(process.env.NODE_ENV == "development"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")));

app.get('*',(req,res)=>{
    res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
})
}