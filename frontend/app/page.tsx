
"use client";

import { useState } from "react";

type Technique = "zero-shot" | "few-shot" | "role";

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

  async function generateEmail() {
    if (!details.recipient.trim() || !details.purpose.trim()) {
      setError("Please enter recipient and email purpose.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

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
    if (!details.recipient.trim() || !details.purpose.trim()) {
      setError("Please enter recipient and email purpose.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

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

          <h2 className="mb-6 text-xl font-semibold">
            Email Details
          </h2>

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
          <div className="mt-4 rounded-lg bg-indigo-500/10 p-4 text-sm text-indigo-300">
            {
              techniques.find((item) => item.value === technique)
                ?.description
            }
          </div>

          {/* Buttons */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">

            <button
              onClick={generateEmail}
              disabled={loading}
              className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate Email"}
            </button>

            <button
              onClick={compareEmails}
              disabled={loading}
              className="rounded-lg border border-indigo-500 px-5 py-3 font-semibold text-indigo-300 transition hover:bg-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Please wait..." : "Compare All Techniques"}
            </button>

          </div>

          {error && (
            <p className="mt-5 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

        </section>

        {/* Generated Results */}
        {results.length > 0 && (
          <section className="mt-10">

            <h2 className="mb-6 text-2xl font-bold">
              Generated Emails
            </h2>

            <div className="grid gap-6">

              {results.map((result) => (

                <div
                  key={result.technique}
                  className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                >

                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-indigo-300">
                      {techniques.find(
                        (item) => item.value === result.technique
                      )?.title}
                    </h3>

                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(result.email)
                      }
                      className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
                    >
                      Copy Email
                    </button>
                  </div>

                  <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-slate-300">
                    {result.email}
                  </pre>

                </div>

              ))}

            </div>
          </section>
        )}

        <footer className="mt-12 text-center text-sm text-slate-500">
          Built with Next.js, TypeScript, Express.js and OpenAI
        </footer>

      </div>
    </main>
  );
}
