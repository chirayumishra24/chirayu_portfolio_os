"use client";

import React, { useRef } from "react";
import { useResumeBuilderStore } from "../../../store/resumeBuilderStore";
import { projects as allPortfolioProjects } from "../../../data/portfolio";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ExternalLink,
  Printer,
  Download,
  Edit3,
} from "lucide-react";
import { clsx } from "clsx";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function ResumePreview() {
  const {
    formData,
    selectedProjectIds,
    activeTemplate,
    setActiveTemplate,
    isEditing,
    setIsEditing,
    updateField,
  } = useResumeBuilderStore();

  const printRef = useRef<HTMLDivElement>(null);

  // Filter projects based on selectedProjectIds
  const displayProjects = selectedProjectIds
    .map((idx) => {
      const p = allPortfolioProjects[idx];
      if (!p) return null;
      return {
        title: p.name,
        linkText: p.liveUrl ? "Live Demo" : p.githubUrl ? "GitHub" : "",
        linkUrl: p.liveUrl || p.githubUrl || "",
        date: "",
        tech: p.tech.join(", "),
        points: [p.description, ...p.outcomes.slice(0, 2)],
      };
    })
    .filter(Boolean);

  // PDF Export using html2canvas & jsPDF
  const handleExportPDF = async () => {
    if (!printRef.current) return;
    try {
      const element = printRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: activeTemplate === "classic" ? "#ffffff" : "#09090b",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${formData.name.toLowerCase().replace(/\s+/g, "_")}_resume.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      window.print();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const isDark = activeTemplate === "modern";

  return (
    <div className="flex h-full flex-col">
      {/* Action bar on top of preview */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-sys-border bg-zinc-950/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium text-zinc-400">Template:</span>
          <div className="flex items-center rounded-lg border border-sys-border bg-zinc-900/60 p-0.5 text-xs">
            <button
              onClick={() => setActiveTemplate("classic")}
              className={clsx(
                "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all",
                activeTemplate === "classic"
                  ? "bg-zinc-100 text-zinc-950 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              Classic White
            </button>
            <button
              onClick={() => setActiveTemplate("modern")}
              className={clsx(
                "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-all",
                activeTemplate === "modern"
                  ? "bg-sys-accent text-zinc-950 font-bold shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              Modern OS
            </button>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className={clsx(
              "flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
              isEditing
                ? "border-sys-accent bg-sys-accent/15 text-sys-accent"
                : "border-sys-border bg-zinc-900/60 text-zinc-400 hover:text-zinc-200"
            )}
          >
            <Edit3 size={12} />
            <span>{isEditing ? "Editing Active" : "Inline Edit"}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-lg border border-sys-border bg-zinc-900/60 px-2.5 py-1 text-[11px] font-semibold text-zinc-300 transition-colors hover:bg-zinc-800 active:scale-95"
          >
            <Printer size={12} />
            <span>Print</span>
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 rounded-lg bg-sys-accent px-3 py-1 text-[11px] font-bold text-zinc-950 transition-all hover:bg-sys-accent-hover active:scale-95"
          >
            <Download size={12} />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Preview Scrollable Viewport */}
      <div className="flex-1 overflow-y-auto bg-zinc-950 p-4 sm:p-6 select-text">
        <div
          ref={printRef}
          className={clsx(
            "mx-auto w-full max-w-[780px] rounded-xl border p-8 sm:p-10 shadow-2xl transition-colors duration-200",
            isDark
              ? "border-zinc-800 bg-zinc-950 text-zinc-200"
              : "border-zinc-200 bg-white text-zinc-800"
          )}
        >
          {/* Header */}
          <div
            className={clsx(
              "border-b pb-5",
              isDark ? "border-zinc-800" : "border-zinc-300"
            )}
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h1
                  className={clsx(
                    "text-2xl sm:text-3xl font-extrabold tracking-tight",
                    isDark ? "text-zinc-50" : "text-zinc-900"
                  )}
                  contentEditable={isEditing}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField("name", e.currentTarget.innerText)
                  }
                >
                  {formData.name}
                </h1>
                <p
                  className={clsx(
                    "text-xs font-semibold tracking-wide uppercase font-mono mt-1",
                    isDark ? "text-sys-accent" : "text-zinc-600"
                  )}
                  contentEditable={isEditing}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    updateField("jobTitle", e.currentTarget.innerText)
                  }
                >
                  {formData.jobTitle}
                </p>
              </div>

              {/* Contact meta */}
              <div
                className={clsx(
                  "mt-3 sm:mt-0 space-y-1 text-right text-[11px]",
                  isDark ? "text-zinc-400" : "text-zinc-600"
                )}
              >
                {formData.location && (
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <MapPin size={12} className="shrink-0" />
                    <span>{formData.location}</span>
                  </div>
                )}
                {formData.email && (
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <Mail size={12} className="shrink-0" />
                    <span className="font-mono">{formData.email}</span>
                  </div>
                )}
                {formData.phone && (
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <Phone size={12} className="shrink-0" />
                    <span>{formData.phone}</span>
                  </div>
                )}
                {formData.linkedin && (
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <Globe size={12} className="shrink-0" />
                    <span>{formData.linkedin}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          {formData.summary && (
            <div className="mt-5 space-y-1.5">
              <h2
                className={clsx(
                  "text-[11px] font-bold uppercase tracking-wider",
                  isDark ? "text-sys-accent" : "text-zinc-900"
                )}
              >
                Professional Summary
              </h2>
              <p
                className={clsx(
                  "text-xs leading-relaxed",
                  isDark ? "text-zinc-300" : "text-zinc-700",
                  isEditing && "rounded border border-dashed border-sys-accent/40 p-1.5"
                )}
                contentEditable={isEditing}
                suppressContentEditableWarning
                onBlur={(e) =>
                  updateField("summary", e.currentTarget.innerText)
                }
              >
                {formData.summary}
              </p>
            </div>
          )}

          {/* Skills Section */}
          {formData.skills.length > 0 && (
            <div className="mt-5 space-y-2">
              <h2
                className={clsx(
                  "text-[11px] font-bold uppercase tracking-wider",
                  isDark ? "text-sys-accent" : "text-zinc-900"
                )}
              >
                Skills & Technical Competencies
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {formData.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className={clsx(
                      "rounded px-2 py-0.5 text-[10.5px] font-medium transition-colors",
                      isDark
                        ? s.highlighted
                          ? "bg-sys-accent/15 text-sys-accent font-semibold border border-sys-accent/30"
                          : "bg-zinc-900 text-zinc-300 border border-zinc-800"
                        : s.highlighted
                        ? "bg-zinc-900 text-zinc-50 font-semibold"
                        : "bg-zinc-100 text-zinc-800 border border-zinc-200"
                    )}
                  >
                    {s.text}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Work Experience */}
          {formData.experience.length > 0 && (
            <div className="mt-5 space-y-3">
              <h2
                className={clsx(
                  "text-[11px] font-bold uppercase tracking-wider",
                  isDark ? "text-sys-accent" : "text-zinc-900"
                )}
              >
                Experience
              </h2>
              <div className="space-y-4">
                {formData.experience.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs">
                      <div>
                        <span
                          className={clsx(
                            "font-bold",
                            isDark ? "text-zinc-100" : "text-zinc-900"
                          )}
                        >
                          {exp.role}
                        </span>
                        <span
                          className={clsx(
                            "ml-1 font-semibold",
                            isDark ? "text-sys-accent" : "text-zinc-600"
                          )}
                        >
                          • {exp.company}
                        </span>
                      </div>
                      <span
                        className={clsx(
                          "text-[11px] font-mono",
                          isDark ? "text-zinc-400" : "text-zinc-500"
                        )}
                      >
                        {exp.date}
                        {exp.location ? ` | ${exp.location}` : ""}
                      </span>
                    </div>
                    <ul className="list-disc space-y-1 pl-4 text-xs">
                      {exp.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className={clsx(
                            "leading-relaxed",
                            isDark ? "text-zinc-300" : "text-zinc-700"
                          )}
                        >
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Selected Projects */}
          {displayProjects.length > 0 && (
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2
                  className={clsx(
                    "text-[11px] font-bold uppercase tracking-wider",
                    isDark ? "text-sys-accent" : "text-zinc-900"
                  )}
                >
                  Featured Projects
                </h2>
                <span className="text-[10px] text-zinc-400">
                  {displayProjects.length} selected
                </span>
              </div>
              <div className="space-y-3">
                {displayProjects.map((p, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={clsx(
                            "font-bold",
                            isDark ? "text-zinc-100" : "text-zinc-900"
                          )}
                        >
                          {p?.title}
                        </span>
                        {p?.linkUrl && (
                          <a
                            href={p.linkUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={clsx(
                              "inline-flex items-center gap-0.5 text-[10px] underline",
                              isDark ? "text-sys-accent" : "text-blue-600"
                            )}
                          >
                            <span>{p.linkText || "Link"}</span>
                            <ExternalLink size={9} />
                          </a>
                        )}
                      </div>
                      {p?.tech && (
                        <span
                          className={clsx(
                            "text-[10px] font-mono",
                            isDark ? "text-zinc-400" : "text-zinc-500"
                          )}
                        >
                          {p.tech}
                        </span>
                      )}
                    </div>
                    <ul className="list-disc space-y-0.5 pl-4 text-xs">
                      {p?.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className={clsx(
                            "leading-relaxed",
                            isDark ? "text-zinc-300" : "text-zinc-700"
                          )}
                        >
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {formData.education.length > 0 && (
            <div className="mt-5 space-y-2">
              <h2
                className={clsx(
                  "text-[11px] font-bold uppercase tracking-wider",
                  isDark ? "text-sys-accent" : "text-zinc-900"
                )}
              >
                Education
              </h2>
              <div className="space-y-2">
                {formData.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs"
                  >
                    <div>
                      <span
                        className={clsx(
                          "font-bold",
                          isDark ? "text-zinc-100" : "text-zinc-900"
                        )}
                      >
                        {edu.degree}
                      </span>
                      {edu.school && (
                        <span
                          className={clsx(
                            "ml-1 font-medium",
                            isDark ? "text-zinc-400" : "text-zinc-600"
                          )}
                        >
                          — {edu.school}
                        </span>
                      )}
                    </div>
                    <div
                      className={clsx(
                        "text-[11px] font-mono",
                        isDark ? "text-zinc-400" : "text-zinc-500"
                      )}
                    >
                      {edu.gpa && <span>CGPA/GPA: {edu.gpa}</span>}
                      {edu.date && <span className="ml-2">({edu.date})</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Sections */}
          {formData.customSections.map((sec, idx) => (
            <div key={idx} className="mt-5 space-y-2">
              <h2
                className={clsx(
                  "text-[11px] font-bold uppercase tracking-wider",
                  isDark ? "text-sys-accent" : "text-zinc-900"
                )}
              >
                {sec.title}
              </h2>
              <div className="space-y-2">
                {sec.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="space-y-0.5 text-xs">
                    <div className="flex justify-between">
                      <span className="font-bold">{item.title}</span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {item.date}
                      </span>
                    </div>
                    {item.subtitle && (
                      <p className="text-zinc-400">{item.subtitle}</p>
                    )}
                    {item.points && item.points.length > 0 && (
                      <ul className="list-disc pl-4 space-y-0.5">
                        {item.points.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
