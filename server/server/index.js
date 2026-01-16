import express from "express"
import cors from "cors"
import GenRecipe from "./GenAI.js"

import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});


const app=express();
app.use(cors());
app.use(express.json());

app.post("/api/recipe",async (req, res)=>{
    try{
        const {ingredientsList}=req.body;
        const recipe=await GenRecipe(ingredientsList);
        res.json({recipe})
    }
    catch(err){
        res.status(500).json(err.message);
        }});


app.listen(3001,()=>console.log("Server running on 3001"));