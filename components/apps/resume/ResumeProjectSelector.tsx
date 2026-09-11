"use client";

import React from "react";
import { projects } from "../../../data/portfolio";
import { useResumeBuilderStore } from "../../../store/resumeBuilderStore";
import { Check, Code2, GripVertical } from "lucide-react";
import { clsx } from "clsx";

export default function ResumeProjectSelector() {
  const { selectedProjectIds, toggleProjectSelection } = useResumeBuilderStore();

  return (
    <div className="space-y-4 p-4">
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-zinc-100">
          Select Projects for Resume
        </h3>
        <p className="text-[11px] text-zinc-500">
          Toggle which projects appear on your generated resume. Only selected
          projects will be included.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {projects.map((proj, index) => {
          const isSelected = selectedProjectIds.includes(index);
          return (
            <button
              key={proj.name}
              onClick={() => toggleProjectSelection(index)}
              className={clsx(
                "group relative flex items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200",
                isSelected
                  ? "border-sys-accent/60 bg-sys-accent/5 shadow-[0_0_20px_rgba(var(--accent-rgb),0.08)]"
                  : "border-sys-border bg-zinc-900/30 hover:border-zinc-700 hover:bg-zinc-900/60"
              )}
            >
              {/* Drag Handle Placeholder */}
              <div className="mt-0.5 shrink-0 text-zinc-600 opacity-0 group-hover:opacity-50 transition-opacity">
                <GripVertical size={14} />
              </div>

              {/* Checkbox */}
              <div
                className={clsx(
                  "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200",
                  isSelected
                    ? "border-sys-accent bg-sys-accent text-zinc-950"
                    : "border-zinc-600 bg-zinc-950"
                )}
              >
                {isSelected && <Check size={12} strokeWidth={3} />}
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <Code2
                    size={13}
                    className={clsx(
                      isSelected ? "text-sys-accent" : "text-zinc-500"
                    )}
                  />
                  <h4
                    className={clsx(
                      "text-xs font-bold",
                      isSelected ? "text-zinc-100" : "text-zinc-300"
                    )}
                  >
                    {proj.name}
                  </h4>
                </div>
                <p className="text-[11px] leading-relaxed text-zinc-500 line-clamp-2">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {proj.tech.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className={clsx(
                        "text-[8.5px] font-mono px-1.5 py-0.5 rounded",
                        isSelected
                          ? "bg-sys-accent/10 text-sys-accent/80"
                          : "bg-zinc-950 text-zinc-500"
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Selected Badge */}
              {isSelected && (
                <span className="absolute right-3 top-3 text-[9px] font-bold uppercase tracking-wider text-sys-accent">
                  Included
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between rounded-lg border border-sys-border/50 bg-zinc-950/60 px-3 py-2 text-[11px]">
        <span className="text-zinc-500">
          {selectedProjectIds.length} of {projects.length} projects selected
        </span>
        <div className="flex gap-2">
          <button
            onClick={() =>
              useResumeBuilderStore
                .getState()
                .setSelectedProjectIds(projects.map((_, i) => i))
            }
            className="text-sys-accent hover:underline"
          >
            Select All
          </button>
          <button
            onClick={() =>
              useResumeBuilderStore.getState().setSelectedProjectIds([])
            }
            className="text-zinc-500 hover:text-zinc-300"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
