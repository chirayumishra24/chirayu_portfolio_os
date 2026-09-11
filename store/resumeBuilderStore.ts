import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ResumeBuilderData,
  getResumeBuilderDefaults,
} from "../data/portfolio";

interface ResumeBuilderState {
  formData: ResumeBuilderData;
  selectedProjectIds: number[];
  activeTemplate: "classic" | "modern";
  isEditing: boolean;
  showJobModal: boolean;
  activeTab: "selector" | "editor" | "preview";

  setFormData: (data: ResumeBuilderData) => void;
  updateField: <K extends keyof ResumeBuilderData>(key: K, value: ResumeBuilderData[K]) => void;
  toggleProjectSelection: (index: number) => void;
  setSelectedProjectIds: (ids: number[]) => void;
  setActiveTemplate: (t: "classic" | "modern") => void;
  setIsEditing: (v: boolean) => void;
  setShowJobModal: (v: boolean) => void;
  setActiveTab: (t: "selector" | "editor" | "preview") => void;
  syncFromPortfolio: () => void;
  resetAll: () => void;
}

const defaults = getResumeBuilderDefaults();

export const useResumeBuilderStore = create<ResumeBuilderState>()(
  persist(
    (set) => ({
      formData: defaults,
      selectedProjectIds: defaults.projects.map((_, i) => i),
      activeTemplate: "classic",
      isEditing: false,
      showJobModal: false,
      activeTab: "preview",

      setFormData: (formData) => set({ formData }),
      updateField: (key, value) =>
        set((s) => ({ formData: { ...s.formData, [key]: value } })),
      toggleProjectSelection: (index) =>
        set((s) => ({
          selectedProjectIds: s.selectedProjectIds.includes(index)
            ? s.selectedProjectIds.filter((i) => i !== index)
            : [...s.selectedProjectIds, index],
        })),
      setSelectedProjectIds: (ids) => set({ selectedProjectIds: ids }),
      setActiveTemplate: (activeTemplate) => set({ activeTemplate }),
      setIsEditing: (isEditing) => set({ isEditing }),
      setShowJobModal: (showJobModal) => set({ showJobModal }),
      setActiveTab: (activeTab) => set({ activeTab }),
      syncFromPortfolio: () => {
        const fresh = getResumeBuilderDefaults();
        set({
          formData: fresh,
          selectedProjectIds: fresh.projects.map((_, i) => i),
        });
      },
      resetAll: () => {
        const fresh = getResumeBuilderDefaults();
        set({
          formData: fresh,
          selectedProjectIds: fresh.projects.map((_, i) => i),
          activeTemplate: "classic",
          isEditing: false,
          showJobModal: false,
          activeTab: "preview",
        });
      },
    }),
    {
      name: "chirayu-resume-builder",
      partialize: (state) => ({
        formData: state.formData,
        selectedProjectIds: state.selectedProjectIds,
        activeTemplate: state.activeTemplate,
      }),
    }
  )
);
