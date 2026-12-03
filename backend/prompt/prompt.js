
export function createPrompt(details, technique) {
    const { recipient, purpose, Tone, Points } = details;

    const emailDetails = `
        Recipient: ${recipient}
        Purpose: ${purpose}
        Tone: ${Tone || "Professional"}
        Important Points: ${Points || "None provided"}`;


    const systemPrompt = `
        You are a professional email writing assistant.
        Write clear, grammatically correct and appropriate emails.
        Do not invent information.`;



    const prompts = {
        "zero-shot": {
            system: systemPrompt,
            user: `Write an email based on the following details:
            ${emailDetails}

            Include a subject line and email body.
            Do not add explanations outside the email.
            Do not use placeholders like [Your Name].
            End with "Best regards" only.`
        },

        "few-shot": {
            system: systemPrompt,
            user: `Write an email based on the details below.
            Follow the format and style of these examples.

            Example 1:
            Recipient: Project Manager
            Purpose: Request a meeting
            Tone: Professional

            Email:
            Subject: Meeting Request - Project Review
            Dear Project Manager,
            I would like to schedule a meeting to review the project progress.
            Action needed: Please share your available time slots.
            Best regards

            Example 2:
            Recipient: Client
            Purpose: Follow up on a proposal
            Tone: Friendly

            Email:
            Subject: Follow-up on Our Proposal
            Hi there,
            I wanted to check in on the proposal we shared last week.
            Action needed: Please share your feedback.
            Best regards

            Now generate an email using these details:
            ${emailDetails}

            Follow the examples' format.
            Do not add explanations outside the email.`
        },

        "role": {
            system: `You are a senior corporate communication specialist
                with 15 years of experience writing executive business emails.
                Your emails are clear, direct and professional.
                You understand business communication and appropriate tone.`,
            user: `Write an email using the following details:
            ${emailDetails}

            Follow these rules:
            - Write a specific subject.
            - Open with the purpose.
            - Keep paragraphs short.
            - Match the requested tone.
            - Include all important points.
            - End with "Best regards".
            - Do not use placeholders.`
        },

        "system": {
            system: `
                You are an AI email writing assistant.
                Your permanent instructions:
                - Always write professional emails.
                - Always include a meaningful subject line.
                - Use a polite greeting.
                - Keep the email clear and concise.
                - Maintain proper email formatting.
                - Never invent information.
                - End with "Best regards".
                - Do not include explanations outside the email.`,
            user: `Write an email using these details:
            ${emailDetails}`
        },

        "instruction": {
            system: systemPrompt,
            user: `Follow these instructions carefully:
            1. Identify the recipient.
            2. Understand the purpose of the email.
            3. Include all the important points.
            4. Use the requested tone.
            5. Write a meaningful subject line.
            6. Start with an appropriate greeting.
            7. Explain the purpose clearly.
            8. End with a suitable closing.

            Email details:
            ${emailDetails}
            Return only the email.`
        },

        "context": {
            system: systemPrompt,
            user: `You are given an email request with background context.

            Background context:
            ${Points || "No additional background context provided."}
            Understand the background information before
            writing the email.

            Email details:
            Recipient: ${recipient}
            Purpose: ${purpose}
            Tone: ${Tone || "Professional"}
            Use the context wherever relevant.
            Do not invent additional information.
            Generate the complete email.`
        },

        "constraint": {
            system: systemPrompt,
            user: `Write an email using the following details:
            ${emailDetails}
            
            Follow these constraints strictly:
            - Maximum 120 words.
            - Use simple English.
            - Maintain the requested tone.
            - Include a subject line.
            - Include a greeting.
            - Include all important points.
            - Avoid unnecessary explanations.
            - Do not use placeholders.
            - End with "Best regards".
            Return only the email.`
        },

        "structured": {
            system: `
                You are an email generation assistant.
                Return valid JSON only.
                Do not include Markdown or code fences.`,
            user: `Generate an email using these details:
            ${emailDetails}

            Return JSON with exactly these fields:
            {
                "subject": "Email subject",
                "greeting": "Email greeting",
                "body": "Email body",
                "closing": "Best regards",
                "completeEmail": "Complete formatted email"
            }`
        },

        "template": {
            system: systemPrompt,
            user: `Use the following reusable email prompt template:

            Dear {{recipient}},
            I am writing to {{purpose}}.
            Important details:
            {{points}}
            Use a {{tone}} tone.
            Generate a complete email using the following values:
            Recipient: ${recipient}
            Purpose: ${purpose}
            Points: ${Points || "No additional points"}
            Tone: ${Tone || "Professional"}

            Replace every placeholder with the appropriate value.
            Do not leave placeholders in the final output.`
        },

        "chaining": {
            system: systemPrompt,
            user: `Analyze the following email requirements.
            ${emailDetails}

            Identify:
            - Recipient
            - Purpose
            - Tone
            - Important information
            Return a concise analysis that can be
            used to write the email.`
        },

        "step": {
            system: systemPrompt,
            user: `Follow these steps to create an email:
            Step 1: Identify the recipient.
            Step 2: Understand the purpose.
            Step 3: Identify the requested tone.
            Step 4: Organize the important points.
            Step 5: Create a suitable subject line.
            Step 6: Write the email body.
            Step 7: Check grammar and clarity.
            Step 8: Return the final email.

            Email details:
            ${emailDetails}
            Do not reveal internal reasoning.
            Return only the final email.`
        },

        "critique": {
            system: systemPrompt,
            user: `Write an email using these details:
            ${emailDetails}

            Create a good initial draft.
            Review the draft for:
            - Grammar
            - Clarity
            - Professional tone
            - Completeness
            - Relevance
            Improve any issues found.
            Return only the refined email.`
        }
    };

    return prompts[technique] || null;
}
