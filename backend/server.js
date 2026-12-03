import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";


dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

function createPrompt(details,technique)
{
    const {recipient,purpose,Tone,Points}=details;
    const emailDetails=`
       Recipient: ${recipient}
        Purpose: ${purpose}
        Tone: ${Tone}
        Points: ${Points}
    `;

    if(technique==="zero-shot")
    {
        return `Write an email based on the following details:
                ${emailDetails}
                Include a subject line and the email body.
                Do not add explanations outside the email.
                Do not use placeholders like [Your Name]. End the email with "Best regards" only.`;   
    }
    if(technique==="few-shot")
    {
        return `Write an email based on the details below. Follow the exact format and style of the examples.
                Example 1:
                Recipient: Project Manager
                Purpose: Request a meeting
                Tone: Professional
                Email:
                Subject: Meeting Request - Project Review
                Dear Project Manager,
                I would like to schedule a meeting to review the project progress.
                Action needed: Please reply with your available time slots this week.
                Warm regards

                Example 2:
                Recipient: Client
                Purpose: Follow up on a proposal
                Tone: Friendly
                Email:
                Subject: Quick Follow-up on Our Proposal
                Hi there,
                I wanted to check in on the proposal we shared last week.
                Action needed: Please share your feedback by Friday.
                Warm regards

                Example 3:
                Recipient: Professor
                Purpose: Request a deadline extension
                Tone: Formal
                Email:
                Subject: Request for Assignment Extension
                Dear Professor,
                I am writing to request a short extension on the assignment due to a family emergency.
                Action needed: Please confirm whether a new deadline of Monday is acceptable.
                Warm regards

                Now write the email for these details:
                ${emailDetails}
                Email:
                Do not add explanations outside the email.
                Do not use placeholders like [Your Name].
                `;       
    }
    if(technique==="role")
    {
        return `You are a senior corporate communication specialist with 15 years of experience writing executive business emails.
                Your emails are known for being clear, direct and easy to act on.
                Follow these rules strictly:
                - Write a specific, concise subject line.
                - Open with the purpose of the email in the first sentence.
                - Keep every paragraph to two sentences maximum.
                - Match the requested tone exactly.
                - Include every important point provided.
                - End with one clear, specific call to action.
                - Close with "Best regards" only. Do not use placeholders like [Your Name].
                - Do not add explanations outside the email.
                Email details:
                ${emailDetails}`;
    }    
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

        const prompt=createPrompt({recipient,purpose,Tone,Points},technique);

        const response=await openai.responses.create({
            model: "gpt-4.1-mini",
            input: prompt,
        });

        res.json({technique, email: response.output_text});

    }
    catch (error)
    {
        console.error("Error generating email:", error);
        res.status(500).json({ error: "An error occurred while generating the email." });
    }
})


app.post("/comp",async(req,res)=>{
    try
    {
        const technique=[
            "zero-shot",
            "few-shot",
            "role"
        ];
        const result=await Promise.all(technique.map(async(t)=>{
            const prompt=createPrompt(req.body,t);
            const response=await openai.responses.create({
                model: "gpt-4.1-mini",
                input: prompt,
            });
            return {technique:t,email:response.output_text};
        }));
        res.json({results:result});  
    }
    catch (error)
    {
        console.error("Error generating email:", error);
        res.status(500).json({ error: "An error occurred while generating the email." });
    }
})


app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`);
})