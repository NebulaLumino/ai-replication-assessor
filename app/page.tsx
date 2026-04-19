"use client";

import { useState } from "react";

export default function Home() {
  const [methodsProtocol, setMethodsProtocol] = useState("");
  const [studyDesign, setStudyDesign] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!methodsProtocol.trim() && !studyDesign.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ methodsProtocol, studyDesign }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">Experiment Replication Difficulty Assessor</h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Assess the reproducibility of scientific experiments — identify bottlenecks, estimate replication cost, and get minimum reporting standards.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Methods / Protocol Description <span className="text-violet-400">*</span>
            </label>
            <textarea
              value={methodsProtocol}
              onChange={(e) => setMethodsProtocol(e.target.value)}
              placeholder="Paste the experimental methods section, protocol, or detailed description of procedures, reagents, equipment settings, and data analysis steps..."
              rows={12}
              className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition resize-none font-mono text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Study Design Context</label>
            <textarea
              value={studyDesign}
              onChange={(e) => setStudyDesign(e.target.value)}
              placeholder="Provide additional context: sample size, species/strain, lab setting, whether this is a registered report, prior replications, institutional approval status..."
              rows={4}
              className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition resize-none font-mono text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading || (!methodsProtocol.trim() && !studyDesign.trim())}
            className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Assessing Reproducibility...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Assess Replication Difficulty
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-5 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {result && (
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-200">Reproducibility Assessment</h2>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
              <pre className="whitespace-pre-wrap font-sans text-sm text-gray-300 leading-relaxed">{result}</pre>
            </div>
          </div>
        )}

        <div className="mt-16 text-center text-gray-600 text-xs">
          Powered by DeepSeek · Built with Next.js
        </div>
      </div>
    </div>
  );
}