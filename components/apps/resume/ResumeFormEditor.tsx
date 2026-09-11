"use client";

import React, { useState } from "react";
import { useResumeBuilderStore } from "../../../store/resumeBuilderStore";
import {
  User,
  FileText,
  Wrench,
  Briefcase,
  GraduationCap,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Layers,
  RotateCcw,
} from "lucide-react";
import { clsx } from "clsx";

export default function ResumeFormEditor() {
  const { formData, updateField, syncFromPortfolio } =
    useResumeBuilderStore();

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    personal: true,
    summary: true,
    skills: true,
    experience: true,
    education: true,
    custom: false,
  });

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  /* Personal Info Handlers */
  const handlePersonalChange = (
    field: "name" | "jobTitle" | "email" | "phone" | "linkedin" | "location",
    val: string
  ) => {
    updateField(field, val);
  };

  /* Skills Handlers */
  const handleAddSkill = () => {
    updateField("skills", [
      ...formData.skills,
      { text: "New Skill", highlighted: false },
    ]);
  };

  const handleUpdateSkill = (
    index: number,
    text: string,
    highlighted: boolean
  ) => {
    const updated = [...formData.skills];
    updated[index] = { text, highlighted };
    updateField("skills", updated);
  };

  const handleRemoveSkill = (index: number) => {
    updateField(
      "skills",
      formData.skills.filter((_, i) => i !== index)
    );
  };

  /* Experience Handlers */
  const handleAddExperience = () => {
    updateField("experience", [
      ...formData.experience,
      {
        role: "Software Engineer",
        company: "Company Name",
        location: "City, Country",
        date: "2024 - Present",
        points: ["Key achievement or responsibility"],
      },
    ]);
  };

  const handleUpdateExperience = (
    index: number,
    field: string,
    val: string | string[]
  ) => {
    const updated = [...formData.experience];
    updated[index] = { ...updated[index], [field]: val };
    updateField("experience", updated);
  };

  const handleRemoveExperience = (index: number) => {
    updateField(
      "experience",
      formData.experience.filter((_, i) => i !== index)
    );
  };

  const handleAddExpPoint = (expIndex: number) => {
    const exp = formData.experience[expIndex];
    handleUpdateExperience(expIndex, "points", [
      ...exp.points,
      "New bullet point",
    ]);
  };

  const handleUpdateExpPoint = (
    expIndex: number,
    pointIndex: number,
    val: string
  ) => {
    const exp = formData.experience[expIndex];
    const newPoints = [...exp.points];
    newPoints[pointIndex] = val;
    handleUpdateExperience(expIndex, "points", newPoints);
  };

  const handleRemoveExpPoint = (expIndex: number, pointIndex: number) => {
    const exp = formData.experience[expIndex];
    handleUpdateExperience(
      expIndex,
      "points",
      exp.points.filter((_, i) => i !== pointIndex)
    );
  };

  /* Education Handlers */
  const handleAddEducation = () => {
    updateField("education", [
      ...formData.education,
      {
        degree: "B.Tech in Computer Science",
        school: "University Name",
        date: "2021 - 2025",
        gpa: "8.5",
      },
    ]);
  };

  const handleUpdateEducation = (index: number, field: string, val: string) => {
    const updated = [...formData.education];
    updated[index] = { ...updated[index], [field]: val };
    updateField("education", updated);
  };

  const handleRemoveEducation = (index: number) => {
    updateField(
      "education",
      formData.education.filter((_, i) => i !== index)
    );
  };

  /* Custom Section Handlers */
  const handleAddCustomSection = () => {
    updateField("customSections", [
      ...formData.customSections,
      {
        title: "Certifications & Awards",
        column: "left",
        items: [
          {
            title: "Certification Title",
            subtitle: "Issuing Org",
            date: "2024",
            points: ["Credential description or details"],
          },
        ],
      },
    ]);
  };

  const handleRemoveCustomSection = (index: number) => {
    updateField(
      "customSections",
      formData.customSections.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="space-y-4 p-4 text-xs">
      {/* Top action bar */}
      <div className="flex items-center justify-between border-b border-sys-border/50 pb-3">
        <div>
          <h3 className="text-sm font-bold text-zinc-100">Resume Details</h3>
          <p className="text-[11px] text-zinc-500">
            Edit content in real-time. Changes instantly reflect in the preview.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={syncFromPortfolio}
            className="flex items-center gap-1.5 rounded-lg border border-sys-border bg-zinc-900/60 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-300 transition-colors hover:bg-zinc-800"
            title="Re-populate fields from portfolio.ts data"
          >
            <RotateCcw size={12} />
            <span>Reset to Portfolio</span>
          </button>
        </div>
      </div>

      {/* 1. Personal Information */}
      <div className="rounded-xl border border-sys-border bg-zinc-900/40">
        <button
          onClick={() => toggleSection("personal")}
          className="flex w-full items-center justify-between px-4 py-3 text-left font-bold text-zinc-200 hover:text-white"
        >
          <span className="flex items-center gap-2 text-xs">
            <User size={14} className="text-sys-accent" />
            Personal Information
          </span>
          {openSections.personal ? (
            <ChevronUp size={14} />
          ) : (
            <ChevronDown size={14} />
          )}
        </button>

        {openSections.personal && (
          <div className="grid grid-cols-1 gap-3 border-t border-sys-border/40 p-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handlePersonalChange("name", e.target.value)}
                className="w-full rounded-lg border border-sys-border bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Job Title / Role
              </label>
              <input
                type="text"
                value={formData.jobTitle}
                onChange={(e) =>
                  handlePersonalChange("jobTitle", e.target.value)
                }
                className="w-full rounded-lg border border-sys-border bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handlePersonalChange("email", e.target.value)}
                className="w-full rounded-lg border border-sys-border bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Phone
              </label>
              <input
                type="text"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={(e) => handlePersonalChange("phone", e.target.value)}
                className="w-full rounded-lg border border-sys-border bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                LinkedIn / Profile Link
              </label>
              <input
                type="text"
                placeholder="linkedin.com/in/username"
                value={formData.linkedin}
                onChange={(e) =>
                  handlePersonalChange("linkedin", e.target.value)
                }
                className="w-full rounded-lg border border-sys-border bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  handlePersonalChange("location", e.target.value)
                }
                className="w-full rounded-lg border border-sys-border bg-zinc-950 px-3 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Professional Summary */}
      <div className="rounded-xl border border-sys-border bg-zinc-900/40">
        <button
          onClick={() => toggleSection("summary")}
          className="flex w-full items-center justify-between px-4 py-3 text-left font-bold text-zinc-200 hover:text-white"
        >
          <span className="flex items-center gap-2 text-xs">
            <FileText size={14} className="text-sys-accent" />
            Professional Summary
          </span>
          {openSections.summary ? (
            <ChevronUp size={14} />
          ) : (
            <ChevronDown size={14} />
          )}
        </button>

        {openSections.summary && (
          <div className="border-t border-sys-border/40 p-4">
            <textarea
              rows={4}
              value={formData.summary}
              onChange={(e) => updateField("summary", e.target.value)}
              className="w-full rounded-lg border border-sys-border bg-zinc-950 p-3 text-xs leading-relaxed text-zinc-100 focus:border-sys-accent focus:outline-none"
              placeholder="Write a concise overview of your background, core strengths, and what you bring to the team..."
            />
          </div>
        )}
      </div>

      {/* 3. Skills */}
      <div className="rounded-xl border border-sys-border bg-zinc-900/40">
        <button
          onClick={() => toggleSection("skills")}
          className="flex w-full items-center justify-between px-4 py-3 text-left font-bold text-zinc-200 hover:text-white"
        >
          <span className="flex items-center gap-2 text-xs">
            <Wrench size={14} className="text-sys-accent" />
            Skills ({formData.skills.length})
          </span>
          {openSections.skills ? (
            <ChevronUp size={14} />
          ) : (
            <ChevronDown size={14} />
          )}
        </button>

        {openSections.skills && (
          <div className="space-y-3 border-t border-sys-border/40 p-4">
            <p className="text-[11px] text-zinc-400">
              Click the star to highlight a skill on the resume.
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {formData.skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-lg border border-sys-border bg-zinc-950 p-2"
                >
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateSkill(index, skill.text, !skill.highlighted)
                    }
                    className={clsx(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded transition-colors",
                      skill.highlighted
                        ? "bg-amber-500/20 text-amber-400"
                        : "text-zinc-600 hover:text-zinc-400"
                    )}
                    title="Toggle Highlight"
                  >
                    <Sparkles size={12} />
                  </button>
                  <input
                    type="text"
                    value={skill.text}
                    onChange={(e) =>
                      handleUpdateSkill(
                        index,
                        e.target.value,
                        skill.highlighted
                      )
                    }
                    className="min-w-0 flex-1 bg-transparent text-xs text-zinc-200 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(index)}
                    className="text-zinc-600 hover:text-rose-400"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleAddSkill}
              className="flex items-center gap-1 text-[11px] font-semibold text-sys-accent hover:underline"
            >
              <Plus size={12} />
              <span>Add Skill</span>
            </button>
          </div>
        )}
      </div>

      {/* 4. Experience */}
      <div className="rounded-xl border border-sys-border bg-zinc-900/40">
        <button
          onClick={() => toggleSection("experience")}
          className="flex w-full items-center justify-between px-4 py-3 text-left font-bold text-zinc-200 hover:text-white"
        >
          <span className="flex items-center gap-2 text-xs">
            <Briefcase size={14} className="text-sys-accent" />
            Experience ({formData.experience.length})
          </span>
          {openSections.experience ? (
            <ChevronUp size={14} />
          ) : (
            <ChevronDown size={14} />
          )}
        </button>

        {openSections.experience && (
          <div className="space-y-4 border-t border-sys-border/40 p-4">
            {formData.experience.map((exp, expIdx) => (
              <div
                key={expIdx}
                className="space-y-3 rounded-xl border border-sys-border/60 bg-zinc-950 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-sys-accent uppercase tracking-wider">
                    Entry #{expIdx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveExperience(expIdx)}
                    className="text-zinc-500 hover:text-rose-400"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-zinc-400">
                      Role / Position
                    </label>
                    <input
                      type="text"
                      value={exp.role}
                      onChange={(e) =>
                        handleUpdateExperience(expIdx, "role", e.target.value)
                      }
                      className="w-full rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-zinc-400">
                      Company
                    </label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) =>
                        handleUpdateExperience(
                          expIdx,
                          "company",
                          e.target.value
                        )
                      }
                      className="w-full rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-zinc-400">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={exp.date}
                      onChange={(e) =>
                        handleUpdateExperience(expIdx, "date", e.target.value)
                      }
                      className="w-full rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-zinc-400">
                      Location
                    </label>
                    <input
                      type="text"
                      value={exp.location}
                      placeholder="e.g. Remote / New Delhi"
                      onChange={(e) =>
                        handleUpdateExperience(
                          expIdx,
                          "location",
                          e.target.value
                        )
                      }
                      className="w-full rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
                    />
                  </div>
                </div>

                {/* Bullet points */}
                <div className="space-y-2 pt-2">
                  <label className="block text-[10px] font-medium text-zinc-400">
                    Bullet Points
                  </label>
                  {exp.points.map((pt, ptIdx) => (
                    <div key={ptIdx} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sys-accent" />
                      <input
                        type="text"
                        value={pt}
                        onChange={(e) =>
                          handleUpdateExpPoint(expIdx, ptIdx, e.target.value)
                        }
                        className="min-w-0 flex-1 rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-200 focus:border-sys-accent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveExpPoint(expIdx, ptIdx)}
                        className="mt-1.5 text-zinc-600 hover:text-rose-400"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleAddExpPoint(expIdx)}
                    className="flex items-center gap-1 text-[10.5px] font-semibold text-sys-accent hover:underline"
                  >
                    <Plus size={11} />
                    <span>Add Bullet Point</span>
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={handleAddExperience}
              className="flex items-center gap-1.5 rounded-lg border border-sys-border bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-900"
            >
              <Plus size={13} />
              <span>Add Experience</span>
            </button>
          </div>
        )}
      </div>

      {/* 5. Education */}
      <div className="rounded-xl border border-sys-border bg-zinc-900/40">
        <button
          onClick={() => toggleSection("education")}
          className="flex w-full items-center justify-between px-4 py-3 text-left font-bold text-zinc-200 hover:text-white"
        >
          <span className="flex items-center gap-2 text-xs">
            <GraduationCap size={14} className="text-sys-accent" />
            Education ({formData.education.length})
          </span>
          {openSections.education ? (
            <ChevronUp size={14} />
          ) : (
            <ChevronDown size={14} />
          )}
        </button>

        {openSections.education && (
          <div className="space-y-4 border-t border-sys-border/40 p-4">
            {formData.education.map((edu, eduIdx) => (
              <div
                key={eduIdx}
                className="space-y-3 rounded-xl border border-sys-border/60 bg-zinc-950 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-sys-accent uppercase tracking-wider">
                    Degree #{eduIdx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveEducation(eduIdx)}
                    className="text-zinc-500 hover:text-rose-400"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-zinc-400">
                      Degree / Certificate
                    </label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) =>
                        handleUpdateEducation(eduIdx, "degree", e.target.value)
                      }
                      className="w-full rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-zinc-400">
                      Institution / School
                    </label>
                    <input
                      type="text"
                      value={edu.school}
                      placeholder="e.g. University Name"
                      onChange={(e) =>
                        handleUpdateEducation(eduIdx, "school", e.target.value)
                      }
                      className="w-full rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-zinc-400">
                      Years / Graduation Date
                    </label>
                    <input
                      type="text"
                      value={edu.date}
                      placeholder="2021 - 2025"
                      onChange={(e) =>
                        handleUpdateEducation(eduIdx, "date", e.target.value)
                      }
                      className="w-full rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-medium text-zinc-400">
                      GPA / Grade
                    </label>
                    <input
                      type="text"
                      value={edu.gpa}
                      placeholder="8.5 / 10"
                      onChange={(e) =>
                        handleUpdateEducation(eduIdx, "gpa", e.target.value)
                      }
                      className="w-full rounded-md border border-sys-border bg-zinc-900/80 px-2.5 py-1.5 text-xs text-zinc-100 focus:border-sys-accent focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={handleAddEducation}
              className="flex items-center gap-1.5 rounded-lg border border-sys-border bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-900"
            >
              <Plus size={13} />
              <span>Add Education</span>
            </button>
          </div>
        )}
      </div>

      {/* 6. Custom Sections */}
      <div className="rounded-xl border border-sys-border bg-zinc-900/40">
        <button
          onClick={() => toggleSection("custom")}
          className="flex w-full items-center justify-between px-4 py-3 text-left font-bold text-zinc-200 hover:text-white"
        >
          <span className="flex items-center gap-2 text-xs">
            <Layers size={14} className="text-sys-accent" />
            Custom Sections ({formData.customSections.length})
          </span>
          {openSections.custom ? (
            <ChevronUp size={14} />
          ) : (
            <ChevronDown size={14} />
          )}
        </button>

        {openSections.custom && (
          <div className="space-y-4 border-t border-sys-border/40 p-4">
            {formData.customSections.map((sec, secIdx) => (
              <div
                key={secIdx}
                className="space-y-3 rounded-xl border border-sys-border/60 bg-zinc-950 p-4"
              >
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={sec.title}
                    onChange={(e) => {
                      const updated = [...formData.customSections];
                      updated[secIdx].title = e.target.value;
                      updateField("customSections", updated);
                    }}
                    className="rounded border border-sys-border bg-zinc-900 px-2 py-1 text-xs font-bold text-sys-accent focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveCustomSection(secIdx)}
                    className="text-zinc-500 hover:text-rose-400"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                {/* Items */}
                {sec.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="space-y-2 rounded-lg border border-zinc-800 p-3"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Item Title"
                        value={item.title}
                        onChange={(e) => {
                          const updated = [...formData.customSections];
                          updated[secIdx].items[itemIdx].title = e.target.value;
                          updateField("customSections", updated);
                        }}
                        className="rounded border border-sys-border bg-zinc-900 px-2 py-1 text-xs text-zinc-100 focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Date / Subtitle"
                        value={item.date}
                        onChange={(e) => {
                          const updated = [...formData.customSections];
                          updated[secIdx].items[itemIdx].date = e.target.value;
                          updateField("customSections", updated);
                        }}
                        className="rounded border border-sys-border bg-zinc-900 px-2 py-1 text-xs text-zinc-100 focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ))}

            <button
              type="button"
              onClick={handleAddCustomSection}
              className="flex items-center gap-1.5 rounded-lg border border-sys-border bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-900"
            >
              <Plus size={13} />
              <span>Add Custom Section</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
