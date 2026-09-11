"use client";

import React from "react";
import { useResumeBuilderStore } from "../../store/resumeBuilderStore";
import ResumeProjectSelector from "./resume/ResumeProjectSelector";
import ResumeFormEditor from "./resume/ResumeFormEditor";
import ResumePreview from "./resume/ResumePreview";
import ResumeJobModal from "./resume/ResumeJobModal";
import {
  Sparkles,
  CheckSquare,
  FileEdit,
  Eye,
  RotateCcw,
} from "lucide-react";
import { clsx } from "clsx";

export default function ResumeBuilderApp() {
  const {
    activeTab,
    setActiveTab,
    selectedProjectIds,
    setShowJobModal,
    syncFromPortfolio,
  } = useResumeBuilderStore();

  return (
    <div className="relative flex h-full w-full flex-col bg-zinc-950 text-zinc-100 select-none overflow-hidden">
      {/* Top Builder Control Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-sys-border bg-zinc-900/90 px-4 py-2 text-xs">
        {/* Step / Tab navigation */}
        <div className="flex items-center gap-1.5 rounded-xl border border-sys-border bg-zinc-950 p-1">
          <button
            onClick={() => setActiveTab("selector")}
            className={clsx(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all",
              activeTab === "selector"
                ? "bg-sys-accent text-zinc-950 font-bold shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            <CheckSquare size={13} />
            <span>Select Projects</span>
            <span
              className={clsx(
                "ml-1 rounded-full px-1.5 py-0.2 text-[9px] font-mono",
                activeTab === "selector"
                  ? "bg-zinc-950 text-zinc-100"
                  : "bg-zinc-900 text-sys-accent border border-sys-border"
              )}
            >
              {selectedProjectIds.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("editor")}
            className={clsx(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all",
              activeTab === "editor"
                ? "bg-sys-accent text-zinc-950 font-bold shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            <FileEdit size={13} />
            <span>Edit Content</span>
          </button>

          <button
            onClick={() => setActiveTab("preview")}
            className={clsx(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-all",
              activeTab === "preview"
                ? "bg-sys-accent text-zinc-950 font-bold shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            <Eye size={13} />
            <span>Live Preview</span>
          </button>
        </div>

        {/* Global actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowJobModal(true)}
            className="flex items-center gap-1.5 rounded-xl border border-sys-accent/40 bg-sys-accent/10 px-3 py-1.5 text-[11px] font-bold text-sys-accent transition-all hover:bg-sys-accent/20 active:scale-95 shadow-[0_0_15px_rgba(var(--accent-rgb),0.1)]"
          >
            <Sparkles size={12} />
            <span>AI Job Match</span>
          </button>

          <button
            onClick={syncFromPortfolio}
            className="flex items-center gap-1.5 rounded-xl border border-sys-border bg-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-zinc-200"
            title="Reset to default portfolio values"
          >
            <RotateCcw size={12} />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Main Tab Panels */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        {activeTab === "selector" && <ResumeProjectSelector />}
        {activeTab === "editor" && <ResumeFormEditor />}
        {activeTab === "preview" && <ResumePreview />}
      </div>

      {/* AI Job Modal */}
      <ResumeJobModal />
    </div>
  );
}
