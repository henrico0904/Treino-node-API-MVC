import express from "express";
import dotenv from "dotenv";
import jogadoresRoutes from "./src/routes/jogadoresRoutes.js"

const app = express();
app.use(express.json());

dotenv.config();
const serverPort = process.env.PORT||3001

app.get("/" ,(req,res) =>{
    res.send("server ta funcionando")
})

app.listen(serverPort, () =>{
    console.log(`Server rodando em http://localhost:${serverPort}`)
})
