
"use client";

import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";

import { techniques } from "./techniques/tech";
import { createPrompt } from "./techniques/createPrompt";

type Technique = (typeof techniques)[number]["value"];

interface EmailDetails {
  recipient: string;
  purpose: string;
  tone: string;
  points: string;
}

interface EmailResult {
  technique: Technique;
  email: string;
  prompt: string;
}

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

export default function Home() {
  // Email details
  const [details, setDetails] = useState<EmailDetails>({
    recipient: "",
    purpose: "",
    tone: "Professional",
    points: "",
  });

  // Selected technique
  const [technique, setTechnique] =
    useState<Technique>("zero-shot");

  // Results
  const [results, setResults] = useState<EmailResult[]>([]);

  // Prompt editing
  const [editedPrompt, setEditedPrompt] = useState("");
  const [showPrompt, setShowPrompt] = useState(true);

  // UI states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"generate" | "compare">(
    "generate"
  );

  const [copied, setCopied] = useState<string | null>(null);

  // Get selected technique information
  const selectedTechnique = techniques.find(
    (item) => item.value === technique
  );

  // Generate prompt whenever details or technique changes
  const currentPrompt = createPrompt(technique, details);

  useEffect(() => {
    setEditedPrompt(currentPrompt);
  }, [currentPrompt]);

  // Handle input changes
  function handleChange(
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Validate email details
  function validateDetails() {
    if (!details.recipient.trim() || !details.purpose.trim()) {
      setError("Please enter recipient and email purpose.");
      return false;
    }

    return true;
  }

  // Safely read API response
  async function readResponse(response: Response) {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.error || `Request failed with status ${response.status}`
      );
    }

    return data;
  }

  // Generate email using selected technique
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
          details,
          technique,
          customPrompt: editedPrompt,
        }),
      });

      const data = await readResponse(response);

      setResults([
        {
          technique: data.technique,
          email: data.email,
          prompt: data.prompt,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate email. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  // Compare all 12 prompting techniques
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
        body: JSON.stringify({
          details,
        }),
      });

      const data = await readResponse(response);

      setResults(data.results || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to compare techniques."
      );
    } finally {
      setLoading(false);
    }
  }

  // Copy generated email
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

  // Reset application
  function resetForm() {
    setDetails({
      recipient: "",
      purpose: "",
      tone: "Professional",
      points: "",
    });

    setTechnique("zero-shot");
    setResults([]);
    setError("");
    setCopied(null);
    setShowPrompt(true);
    setMode("generate");
  }

  // Change selected technique
  function handleTechniqueChange(value: string) {
    setTechnique(value as Technique);
    setResults([]);
    setError("");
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

          <p className="mt-2 text-sm text-indigo-400">
            Learn • Experiment • Generate • Compare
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
                name="tone"
                value={details.tone}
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
                  handleTechniqueChange(e.target.value)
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
              name="points"
              value={details.points}
              onChange={handleChange}
              rows={4}
              placeholder="Enter the important information that should be included in the email..."
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none transition focus:border-indigo-500"
            />

          </div>

          {/* Technique Explanation */}

          {selectedTechnique && (
            <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-5">

              <div className="mb-3 flex items-center gap-2">

                <span className="rounded-md bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
                  SELECTED TECHNIQUE
                </span>

                <span className="text-xs text-slate-400">
                  Learn Prompt Engineering
                </span>

              </div>

              <h3 className="text-lg font-semibold text-indigo-300">
                {selectedTechnique.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                {selectedTechnique.description}
              </p>

              <div className="mt-4">

                <h4 className="text-sm font-semibold text-white">
                  How does it work?
                </h4>

                <p className="mt-1 text-sm leading-6 text-slate-400">
                  {selectedTechnique.howItWorks}
                </p>

              </div>

              <div className="mt-4 rounded-lg bg-slate-950/70 p-4">

                <h4 className="mb-2 text-sm font-semibold text-indigo-300">
                  Example Prompt
                </h4>

                <p className="whitespace-pre-wrap text-sm leading-6 text-slate-400">
                  {selectedTechnique.example}
                </p>

              </div>

            </div>
          )}

          {/* Prompt Preview and Editing */}

          <div className="mt-6 rounded-xl border border-slate-700 bg-slate-950 p-5">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <div>

                <h3 className="font-semibold text-indigo-300">
                  Prompt Preview & Editor
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Review or modify the prompt before sending it to AI.
                </p>

              </div>

              <button
                onClick={() => setShowPrompt(!showPrompt)}
                className="text-sm text-indigo-400 transition hover:text-indigo-300"
              >
                {showPrompt ? "Hide Prompt" : "View Prompt"}
              </button>

            </div>

            {showPrompt && (
              <>

                <textarea
                  value={editedPrompt}
                  onChange={(e) => setEditedPrompt(e.target.value)}
                  rows={12}
                  className="mt-4 w-full resize-y rounded-lg border border-slate-700 bg-slate-900 p-4 font-mono text-sm leading-6 text-slate-300 outline-none focus:border-indigo-500"
                />

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                  <p className="text-xs text-slate-500">
                    Changes will be sent to the backend.
                  </p>

                  <button
                    onClick={() => setEditedPrompt(currentPrompt)}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    Restore Default Prompt
                  </button>

                </div>

              </>
            )}

          </div>

          {/* Error */}

          {error && (
            <p className="mt-5 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          {/* Action Buttons */}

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

        {/* Loading */}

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

        {/* Generated Results */}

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

                    {/* Result Header */}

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

                    {/* How it works */}

                    {item && (
                      <p className="mb-4 text-sm text-slate-400">
                        <span className="font-semibold text-slate-300">
                          How it works:{" "}
                        </span>
                        {item.howItWorks}
                      </p>
                    )}

                    {/* Generated Prompt */}

                    <details className="mb-5 rounded-lg border border-slate-800 bg-slate-950 p-4">

                      <summary className="cursor-pointer text-sm font-medium text-indigo-400">
                        View Prompt Used
                      </summary>

                      <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-xs leading-6 text-slate-400">
                        {result.prompt}
                      </pre>

                    </details>

                    {/* Generated Email */}

                    <div className="rounded-lg bg-slate-950 p-5">

                      <h4 className="mb-3 text-sm font-semibold text-slate-300">
                        Generated Email
                      </h4>

                      <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-7 text-slate-300">
                        {result.email}
                      </pre>

                    </div>

                  </div>

                );
              })}

            </div>

          </section>
        )}

        {/* Footer */}

        <footer className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">

          Built with Next.js, TypeScript, Express.js and OpenAI

          <p className="mt-2">
            Experiment with prompts. Understand the difference. Generate better results.
          </p>

        </footer>

      </div>

    </main>
  );
}
