
"use client";

import { useState } from "react";

type Technique =
  | "zero-shot"
  | "few-shot"
  | "role"
  | "system"
  | "instruction"
  | "context"
  | "constraint"
  | "structured"
  | "template"
  | "chaining"
  | "step"
  | "critique";

interface EmailDetails {
  recipient: string;
  purpose: string;
  Tone: string;
  Points: string;
}

interface EmailResult {
  technique: Technique;
  email: string;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const techniques: {
  value: Technique;
  title: string;
  description: string;
}[] = [
  {
    value: "zero-shot",
    title: "Zero-Shot Prompting",
    description: "Generate without providing examples.",
  },
  {
    value: "few-shot",
    title: "Few-Shot Prompting",
    description: "Generate using examples in the prompt.",
  },
  {
    value: "role",
    title: "Role Prompting",
    description: "Assign a professional role to the AI.",
  },
  {
    value: "system",
    title: "System Prompting",
    description: "Define the AI's behavior and overall instructions.",
  },
  {
    value: "instruction",
    title: "Instruction Prompting",
    description: "Provide clear instructions for generating an email.",
  },
  {
    value: "context",
    title: "Context Prompting",
    description: "Provide background information to the AI.",
  },
  {
    value: "constraint",
    title: "Constraint Prompting",
    description: "Set limitations and rules for the email.",
  },
  {
    value: "structured",
    title: "Structured Prompting",
    description: "Organize the prompt into specific sections.",
  },
  {
    value: "template",
    title: "Template Prompting",
    description: "Follow a predefined email structure.",
  },
  {
    value: "chaining",
    title: "Prompt Chaining",
    description: "Break email generation into multiple steps.",
  },
  {
    value: "step",
    title: "Step-by-Step Prompting",
    description: "Guide the AI through sequential instructions.",
  },
  {
    value: "critique",
    title: "Critique Prompting",
    description: "Review and improve the generated email.",
  },
];

export default function Home() {
  const [details, setDetails] = useState<EmailDetails>({
    recipient: "",
    purpose: "",
    Tone: "Professional",
    Points: "",
  });

  const [technique, setTechnique] =
    useState<Technique>("zero-shot");

  const [results, setResults] = useState<EmailResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"generate" | "compare">("generate");
  const [copied, setCopied] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setDetails({
      ...details,
      [e.target.name]: e.target.value,
    });
  }

  function validateDetails() {
    if (!details.recipient.trim() || !details.purpose.trim()) {
      setError("Please enter recipient and email purpose.");
      return false;
    }

    return true;
  }

  async function generateEmail() {
    if (!validateDetails()) return;

    setLoading(true);
    setError("");
    setResults([]);
    setMode("generate");

    try {
      const response = await fetch(`${API_URL}/gen`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...details,
          technique,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate email");
      }

      setResults([
        {
          technique: data.technique,
          email: data.email,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  async function compareEmails() {
    if (!validateDetails()) return;

    setLoading(true);
    setError("");
    setResults([]);
    setMode("compare");

    try {
      const response = await fetch(`${API_URL}/comp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(details),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Comparison failed");
      }

      setResults(data.results);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  async function copyEmail(email: string, id: string) {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(id);

      setTimeout(() => {
        setCopied(null);
      }, 2000);
    } catch {
      setError("Unable to copy email. Please try again.");
    }
  }

  function resetForm() {
    setDetails({
      recipient: "",
      purpose: "",
      Tone: "Professional",
      Points: "",
    });

    setTechnique("zero-shot");
    setResults([]);
    setError("");
    setCopied(null);
    setMode("generate");
  }

  const selectedTechnique = techniques.find(
    (item) => item.value === technique
  );

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">
      <div className="mx-auto max-w-5xl">

        {/* Header */}

        <header className="mb-10 text-center">
          <div className="mb-4 inline-block rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            AI Powered Email Assistant
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            AI Email Generator
          </h1>

          <p className="mt-4 text-slate-400">
            Generate professional emails using different
            prompt engineering techniques.
          </p>
        </header>

        {/* Input Form */}

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl sm:p-8">

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Email Details
            </h2>

            <button
              onClick={resetForm}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Reset Form
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">

            {/* Recipient */}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Recipient
              </label>

              <input
                name="recipient"
                value={details.recipient}
                onChange={handleChange}
                placeholder="e.g. Project Manager"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition focus:border-indigo-500"
              />
            </div>

            {/* Purpose */}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Email Purpose
              </label>

              <input
                name="purpose"
                value={details.purpose}
                onChange={handleChange}
                placeholder="e.g. Request leave"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition focus:border-indigo-500"
              />
            </div>

            {/* Tone */}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Email Tone
              </label>

              <select
                name="Tone"
                value={details.Tone}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-indigo-500"
              >
                <option>Professional</option>
                <option>Formal</option>
                <option>Friendly</option>
                <option>Polite</option>
                <option>Casual</option>
                <option>Persuasive</option>
                <option>Apologetic</option>
              </select>
            </div>

            {/* Technique */}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Prompting Technique
              </label>

              <select
                value={technique}
                onChange={(e) =>
                  setTechnique(e.target.value as Technique)
                }
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-indigo-500"
              >
                {techniques.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Important Points */}

          <div className="mt-6">
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Important Points
            </label>

            <textarea
              name="Points"
              value={details.Points}
              onChange={handleChange}
              rows={4}
              placeholder="Enter the important information that should be included in the email..."
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition focus:border-indigo-500"
            />
          </div>

          {/* Selected Technique Description */}

          <div className="mt-4 rounded-lg bg-indigo-500/10 p-4">
            <p className="text-sm font-semibold text-indigo-300">
              {selectedTechnique?.title}
            </p>

            <p className="mt-1 text-sm text-indigo-200/70">
              {selectedTechnique?.description}
            </p>
          </div>

          {/* Error */}

          {error && (
            <p className="mt-5 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          {/* Buttons */}

          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <button
              onClick={generateEmail}
              disabled={loading}
              className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading && mode === "generate"
                ? "Generating Email..."
                : "Generate Email"}
            </button>

            <button
              onClick={compareEmails}
              disabled={loading}
              className="rounded-lg border border-indigo-500 px-5 py-3 font-semibold text-indigo-300 transition hover:bg-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading && mode === "compare"
                ? "Comparing Techniques..."
                : "Compare All 12 Techniques"}
            </button>

          </div>

        </section>

        {/* Generated Results */}

        {loading && (
          <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
            <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-indigo-500/30 border-t-indigo-500" />

            <p className="font-medium text-slate-200">
              {mode === "compare"
                ? "Generating emails using all 12 techniques..."
                : "Generating your email..."}
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Please wait while the AI processes your request.
            </p>
          </div>
        )}

        {results.length > 0 && (
          <section className="mt-10">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

              <div>
                <h2 className="text-2xl font-bold">
                  {mode === "compare"
                    ? "Technique Comparison"
                    : "Generated Email"}
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  {mode === "compare"
                    ? `${results.length} prompting techniques generated.`
                    : "Your email is ready."}
                </p>
              </div>

              {mode === "compare" && (
                <span className="rounded-full bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
                  {results.length} Results
                </span>
              )}

            </div>

            <div className="grid gap-6">

              {results.map((result, index) => {

                const item = techniques.find(
                  (t) => t.value === result.technique
                );

                return (
                  <div
                    key={result.technique}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                  >

                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                      <div>
                        <span className="mb-2 inline-block rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                          Technique {index + 1}
                        </span>

                        <h3 className="text-lg font-semibold text-indigo-300">
                          {item?.title || result.technique}
                        </h3>

                        {item && (
                          <p className="mt-1 text-sm text-slate-500">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() =>
                          copyEmail(result.email, result.technique)
                        }
                        className="rounded-lg border border-slate-700 px-4 py-2 text-sm transition hover:bg-slate-800"
                      >
                        {copied === result.technique
                          ? "Copied!"
                          : "Copy Email"}
                      </button>

                    </div>

                    <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-slate-300">
                      {result.email}
                    </pre>

                  </div>
                );
              })}

            </div>
          </section>
        )}

        {/* Footer */}

        <footer className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          Built with Next.js, TypeScript, Express.js and OpenAI
        </footer>

      </div>
    </main>
  );
}
