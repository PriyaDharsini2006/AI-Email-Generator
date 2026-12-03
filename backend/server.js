import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import {createPrompt} from "./prompt/prompt.js";


dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


const techniques = [
    "zero-shot",
    "few-shot",
    "role",
    "system",
    "instruction",
    "context",
    "constraint",
    "structured",
    "template",
    "chaining",
    "step",
    "critique"
];


async function genEmail(details,technique)
{
    const prompt=createPrompt(details,technique);
    if(!prompt)
    {
        throw new Error(`Invalid technique: ${technique}`);
    }

    const response=await openai.responses.create({
            model: "gpt-4.1-mini",
            instructions: prompt.system,
            input: prompt.user,
        });

    return response.output_text;
}


app.post("/gen",async(req,res)=>{
    try 
    {
        const {recipient,purpose,Tone,Points,technique}=req.body;
        if (!recipient || !purpose || !technique) {
            return res.status(400).json({
                error: "Recipient, purpose and technique are required."
            });
        }

        const details = {recipient, purpose, Tone, Points};
        const email=await genEmail(details, technique);
        res.json({technique, email});

    }
    catch (error)
    {
        console.error("Error generating email:", error);
        res.status(500).json({ error: "An error occurred while generating the email." });
    }
})


app.post("/comp",async(req,res)=>{
    try{
        const details=req.body;
        if(!details.recipient||!details.purpose)
        {
            return res.status(400).json({
                error: "Recipient and purpose are required."
            });
        }

        const result=await Promise.all(techniques.map(async(t)=>{
            const email=await genEmail(details, t);
            return {technique:t,email};
        }))
        res.json({results:result});
    }
    catch(error)
    {
        console.error("Error generating email:", error);
        res.status(500).json({ error: "An error occurred while generating the email." });
    }
})


app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
})