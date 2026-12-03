
export const techniques = [
    {
      value: "zero-shot",
      title: "Zero-Shot Prompting",
      description:
        "Ask the AI to perform a task without giving examples.",
      howItWorks:
        "The AI receives instructions and uses its existing knowledge to generate the email.",
      example:
        "Write a professional leave request email to my manager.",
    },
    {
      value: "few-shot",
      title: "Few-Shot Prompting",
      description:
        "Give the AI examples before asking it to perform a task.",
      howItWorks:
        "The AI studies the provided examples and follows their pattern.",
      example:
        "Example: Input: Request a meeting. Output: Dear Manager, I would like to schedule a meeting. Now write a leave request email in the same style.",
    },
    {
      value: "role",
      title: "Role Prompting",
      description:
        "Assign a specific role to the AI.",
      howItWorks:
        "The role provides a perspective that guides the AI's response.",
      example:
        "You are an experienced HR professional. Write a leave request email.",
    },
    {
      value: "system",
      title: "System Prompting",
      description:
        "Define the AI's overall behavior through system instructions.",
      howItWorks:
        "A system message establishes rules that guide the model throughout the task.",
      example:
        "You are an email-writing assistant. Always use polite and professional language.",
    },
    {
      value: "instruction",
      title: "Instruction Prompting",
      description:
        "Give clear and direct instructions.",
      howItWorks:
        "The AI follows explicit directions about what needs to be generated.",
      example:
        "Write a leave request email. Mention the dates, reason and request for approval.",
    },
    {
      value: "context",
      title: "Context Prompting",
      description:
        "Provide background information about the situation.",
      howItWorks:
        "The AI uses additional context to make the response more relevant.",
      example:
        "I work as a software developer and have completed my assigned tasks. Write a leave request email to my project manager.",
    },
    {
      value: "constraint",
      title: "Constraint Prompting",
      description:
        "Set specific rules and limitations for the output.",
      howItWorks:
        "The AI is instructed to stay within requirements such as length, tone and format.",
      example:
        "Write a leave request email in fewer than 100 words. Use a professional tone.",
    },
    {
      value: "structured",
      title: "Structured Prompting",
      description:
        "Divide the prompt into clearly defined sections.",
      howItWorks:
        "Organizing information into sections makes the task and expected output clear.",
      example:
        "TASK: Write an email. RECIPIENT: Manager. PURPOSE: Request leave. TONE: Professional. OUTPUT: Subject and email body.",
    },
    {
      value: "template",
      title: "Template Prompting",
      description:
        "Give the AI a predefined structure to follow.",
      howItWorks:
        "The AI fills in the required information while maintaining the specified format.",
      example:
        "Subject: [Subject]\nDear [Recipient],\n[Opening]\n[Request]\n[Closing]\nBest regards,\n[Name]",
    },
    {
      value: "chaining",
      title: "Prompt Chaining",
      description:
        "Break a task into multiple connected prompts.",
      howItWorks:
        "The first prompt gathers and organizes information. Its output is passed to the next prompt to generate the final email.",
      example:
        "Step 1: Identify the important email details. Step 2: Use those details to write a professional email.",
    },
    {
      value: "step",
      title: "Step-by-Step Prompting",
      description:
        "Guide the AI through an ordered sequence of subtasks.",
      howItWorks:
        "The prompt tells the AI which aspects to consider in sequence before producing the final output.",
      example:
        "First identify the purpose. Next organize the important points. Then choose an appropriate tone. Finally write the email.",
    },
    {
      value: "critique",
      title: "Critique Prompting",
      description:
        "Ask the AI to review and improve its initial response.",
      howItWorks:
        "The AI first generates an email, evaluates it against requirements and produces an improved version.",
      example:
        "Write a leave request email. Review it for clarity, politeness and grammar. Rewrite it to correct any weaknesses.",
    },
  ] as const;
  