
import { techniques } from "./techniques";

type Details = {
  recipient: string;
  purpose: string;
  tone: string;
  points: string;
};

export function createPrompt(
  technique: string,
  details: Details
) {
  const { recipient, purpose, tone, points } = details;

  const base = `
Recipient: ${recipient}
Purpose: ${purpose}
Tone: ${tone}
Important Points: ${points || "None"}
`;

  const prompts: Record<string, string> = {
    "zero-shot": `
Write an email using the following details.
${base}
Do not use any examples. Generate the email directly.
`,

    "few-shot": `
Follow the writing style of this example.

Example:
Dear Manager,
I would like to request leave for personal reasons.
Thank you for your consideration.

Now generate a new email using:
${base}
`,

    role: `
You are an experienced professional email writer.
Write an appropriate email using:
${base}
`,

    system: `
Follow these rules:
- Always be polite.
- Maintain professional communication.
- Avoid unnecessary information.

Generate an email using:
${base}
`,

    instruction: `
Follow these instructions:
1. Write an appropriate subject.
2. Address the recipient.
3. Explain the purpose clearly.
4. Include all important points.
5. End politely.

${base}
`,

    context: `
Consider the following background and situation.
Understand the relationship with the recipient and the purpose
before writing the email.

${base}
`,

    constraint: `
Write an email with these constraints:
- Tone: ${tone}
- Maximum 150 words.
- Use clear and simple language.
- Include all important points.
- Do not invent information.

${base}
`,

    structured: `
[TASK]
Generate a professional email.

[RECIPIENT]
${recipient}

[PURPOSE]
${purpose}

[TONE]
${tone}

[IMPORTANT POINTS]
${points}

[OUTPUT]
Subject and email body.
`,

    template: `
Follow this exact email structure:

Subject: [Subject]

Dear ${recipient},

[Opening]
[Purpose of email]
[Important details]

[Polite closing]

Best regards,
[Sender Name]

Email details:
${base}
`,

    chaining: `
Perform the task in two connected stages.

Stage 1: Identify and organize the recipient, purpose,
tone and important points from the supplied details.

Stage 2: Use the organized information to generate
a complete professional email.

Details:
${base}
`,

    step: `
Complete these steps in order:
1. Understand the purpose of the email.
2. Identify the recipient.
3. Organize the important points.
4. Select appropriate language for the tone.
5. Write the final email with a subject.

Details:
${base}
`,

    critique: `
First, draft an email using the following details.
Then review your draft for grammar, clarity, tone,
completeness and politeness.
Finally, provide the improved email only.

${base}
`,
  };

  return prompts[technique];
}
