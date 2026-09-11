"use client";

import React, { useState } from "react";
import { useResumeBuilderStore } from "../../../store/resumeBuilderStore";
import {
  Sparkles,
  X,
  Briefcase,
  Building2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  TrendingUp,
} from "lucide-react";

interface JobRecommendation {
  title: string;
  matchScore: number;
  companies: string[];
  rationale: string;
  recommendedSkills: string[];
}

export default function ResumeJobModal() {
  const { showJobModal, setShowJobModal, formData, selectedProjectIds } =
    useResumeBuilderStore();

  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<JobRecommendation[]>([]);
  const [error, setError] = useState<string | null>(null);

  if (!showJobModal) return null;

  const handleFetchRecommendations = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/resume/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: formData.jobTitle,
          skills: formData.skills.map((s) => s.text),
          summary: formData.summary,
          selectedProjectCount: selectedProjectIds.length,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to generate job recommendations");
      }

      const data = await res.json();
      setRecommendations(data.recommendations || []);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-zinc-950/95 backdrop-blur-md overflow-hidden animate-in fade-in duration-150">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-sys-border/60 bg-zinc-900/90 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sys-accent/15 text-sys-accent">
            <Sparkles size={14} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-zinc-100">
              AI Job Match & ATS Advisor
            </h3>
            <p className="text-[10px] text-zinc-400">
              Llama 3.1 analyzes your resume profile to suggest top roles and matching companies.
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowJobModal(false)}
          className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 transition-colors"
          title="Close dialog"
        >
          <X size={15} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-3.5">
        {recommendations.length === 0 && !loading && !error && (
          <div className="rounded-xl border border-dashed border-sys-border p-8 text-center space-y-3">
            <TrendingUp className="mx-auto text-sys-accent" size={32} />
            <h4 className="text-sm font-semibold">Ready to analyze your resume</h4>
            <p className="text-xs text-zinc-400 max-w-md mx-auto">
              Click below to evaluate your current skills, experience, and projects against market demand and discover high-probability job targets.
            </p>
            <button
              onClick={handleFetchRecommendations}
              className="inline-flex items-center gap-2 rounded-xl bg-sys-accent px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-sys-accent-hover transition-all active:scale-95"
            >
              <Sparkles size={14} />
              <span>Analyze Job Matches</span>
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 space-y-3 text-zinc-400">
            <Loader2 className="animate-spin text-sys-accent" size={28} />
            <p className="text-xs font-medium">Analyzing skills and matching market profiles...</p>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-300">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Analysis Notice</p>
              <p className="mt-0.5 text-rose-400">{error}</p>
            </div>
          </div>
        )}

        {recommendations.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-400">
                Top Recommended Roles ({recommendations.length})
              </span>
              <button
                onClick={handleFetchRecommendations}
                className="text-[11px] text-sys-accent hover:underline flex items-center gap-1"
              >
                <Sparkles size={11} /> Re-analyze
              </button>
            </div>

            {recommendations.map((rec, i) => (
              <div
                key={i}
                className="rounded-xl border border-sys-border bg-zinc-900/40 p-3.5 space-y-2.5 transition-all hover:border-zinc-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Briefcase size={13} className="text-sys-accent" />
                    <h4 className="text-xs font-bold text-zinc-100">
                      {rec.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                    <CheckCircle2 size={10} />
                    <span>{rec.matchScore}% Match</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed">
                  {rec.rationale}
                </p>

                {/* Target Companies */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <Building2 size={12} className="text-zinc-500" />
                  <span className="text-[10px] text-zinc-500 font-medium">
                    Top Hiring Environments:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {rec.companies.map((c, cIdx) => (
                      <span
                        key={cIdx}
                        className="rounded bg-zinc-950 px-1.5 py-0.5 text-[9.5px] font-mono text-zinc-300 border border-zinc-800"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended skills */}
                {rec.recommendedSkills?.length > 0 && (
                  <div className="pt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-zinc-400">
                    <span className="text-amber-400 font-medium">ATS Edge Skills:</span>
                    <span>{rec.recommendedSkills.join(", ")}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex shrink-0 items-center justify-between border-t border-sys-border/60 bg-zinc-900/90 px-4 py-2.5">
        <span className="text-[10.5px] text-zinc-500 font-mono">
          Powered by Llama 3.1 AI
        </span>
        <button
          onClick={() => setShowJobModal(false)}
          className="rounded-xl border border-sys-border bg-zinc-950 px-4 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 transition-colors active:scale-95"
        >
          Close
        </button>
      </div>
    </div>
  );
}
