import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  GripVertical,
} from 'lucide-react';
import {
  COLOR_PRESETS,
  FONT_OPTIONS,
  SECTION_LABELS,
  TEMPLATES,
} from '../../data/templates';
import type { FontFamilyKey, HeadingStyle, ResumeData, SectionKey } from '../../types/resume';
import { reorderSections } from '../../utils/resumeLogic';

interface DesignPanelProps {
  resume: ResumeData;
  onChange: (updater: (prev: ResumeData) => ResumeData) => void;
  onOpenTemplateLibrary: () => void;
  mode: 'design' | 'sections';
}

const HEADING_STYLES: Array<{ id: HeadingStyle; label: string }> = [
  { id: 'underline', label: 'Underline' },
  { id: 'clean', label: 'Clean' },
  { id: 'accent-rule', label: 'Rule Line' },
  { id: 'uppercase', label: 'Uppercase' },
  { id: 'boxed', label: 'Boxed' },
];

export const DesignPanel: React.FC<DesignPanelProps> = ({
  resume,
  onChange,
  onOpenTemplateLibrary,
  mode,
}) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const { customization } = resume;

  const updateCustom = (patch: Partial<ResumeData['customization']>) => {
    onChange((prev) => ({
      ...prev,
      customization: { ...prev.customization, ...patch },
    }));
  };

  const toggleSectionVisibility = (key: SectionKey) => {
    onChange((prev) => ({
      ...prev,
      customization: {
        ...prev.customization,
        visibleSections: {
          ...prev.customization.visibleSections,
          [key]: !prev.customization.visibleSections[key],
        },
      },
    }));
  };

  const moveSection = (from: number, to: number) => {
    onChange((prev) => ({
      ...prev,
      customization: {
        ...prev.customization,
        sectionOrder: reorderSections(prev.customization.sectionOrder, from, to),
      },
    }));
  };

  if (mode === 'sections') {
    return (
      <div className="space-y-4 pb-10">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-1">
            Reorder &amp; Toggle Sections
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Drag items to reorder how sections appear on your resume, or use the arrow buttons. Toggle visibility on or off at any time.
          </p>

          <div className="space-y-2">
            {customization.sectionOrder.map((key, idx) => {
              const visible = customization.visibleSections[key];
              return (
                <div
                  key={key}
                  draggable
                  onDragStart={() => setDragIndex(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragIndex !== null && dragIndex !== idx) {
                      moveSection(dragIndex, idx);
                    }
                    setDragIndex(null);
                  }}
                  onDragEnd={() => setDragIndex(null)}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border transition-colors ${
                    dragIndex === idx
                      ? 'border-indigo-500 bg-indigo-50'
                      : visible
                        ? 'border-slate-200 bg-white'
                        : 'border-slate-200 bg-slate-50 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <GripVertical className="w-4 h-4 text-slate-400 cursor-grab shrink-0" aria-hidden="true" />
                    <span className="text-xs font-medium text-slate-800 truncate">
                      {SECTION_LABELS[key]}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveSection(idx, idx - 1)}
                      aria-label={`Move ${SECTION_LABELS[key]} up`}
                      className="p-1 text-slate-500 hover:text-indigo-900 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === customization.sectionOrder.length - 1}
                      onClick={() => moveSection(idx, idx + 1)}
                      aria-label={`Move ${SECTION_LABELS[key]} down`}
                      className="p-1 text-slate-500 hover:text-indigo-900 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSectionVisibility(key)}
                      aria-label={`${visible ? 'Hide' : 'Show'} ${SECTION_LABELS[key]}`}
                      className={`p-1 rounded cursor-pointer ${
                        visible ? 'text-indigo-700 hover:bg-indigo-50' : 'text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      {visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-10">
      {/* Template Quick Switch */}
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <h3 className="text-sm font-semibold text-slate-900">Active Template</h3>
          <button
            type="button"
            onClick={onOpenTemplateLibrary}
            className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 cursor-pointer"
          >
            Browse all 25
          </button>
        </div>
        <select
          aria-label="Switch resume template"
          value={resume.templateId}
          onChange={(e) => {
            const tpl = TEMPLATES.find((t) => t.id === e.target.value);
            if (!tpl) return;
            onChange((prev) => ({
              ...prev,
              templateId: tpl.id,
              customization: {
                ...prev.customization,
                primaryColor: tpl.defaultPrimary,
                secondaryColor: tpl.defaultSecondary,
                fontFamily: tpl.defaultFont,
                headingStyle: tpl.defaultHeadingStyle,
                showPhoto: tpl.supportsPhoto,
              },
            }));
          }}
          className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-indigo-600 focus:outline-none"
        >
          {TEMPLATES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} — {t.category}
            </option>
          ))}
        </select>
      </div>

      {/* Color Presets */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Colors</h3>
        <div className="grid grid-cols-2 gap-2">
          {COLOR_PRESETS.map((preset) => {
            const isActive =
              customization.primaryColor.toLowerCase() === preset.primary.toLowerCase() &&
              customization.secondaryColor.toLowerCase() === preset.secondary.toLowerCase();
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => updateCustom({ primaryColor: preset.primary, secondaryColor: preset.secondary })}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                  isActive ? 'border-indigo-600 bg-indigo-50/70 font-semibold text-indigo-950' : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <span className="flex items-center -space-x-1 shrink-0">
                  <span className="w-4 h-4 rounded-full border border-white" style={{ backgroundColor: preset.primary }} />
                  <span className="w-4 h-4 rounded-full border border-white" style={{ backgroundColor: preset.secondary }} />
                </span>
                <span className="truncate flex-1">{preset.name}</span>
                {isActive && <Check className="w-3.5 h-3.5 text-indigo-700 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <label className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700">
            Primary
            <input
              type="color"
              value={customization.primaryColor}
              onChange={(e) => updateCustom({ primaryColor: e.target.value })}
              className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700">
            Accent
            <input
              type="color"
              value={customization.secondaryColor}
              onChange={(e) => updateCustom({ secondaryColor: e.target.value })}
              className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
            />
          </label>
        </div>
      </div>

      {/* Typography */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3.5">
        <h3 className="text-sm font-semibold text-slate-900">Typography</h3>

        <div>
          <label htmlFor="font-select" className="block text-xs font-medium text-slate-600 mb-1">
            Font Family
          </label>
          <select
            id="font-select"
            value={customization.fontFamily}
            onChange={(e) => updateCustom({ fontFamily: e.target.value as FontFamilyKey })}
            className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.key} value={f.key}>
                {f.label} ({f.style})
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-600 mb-1">
            <span>Heading Style</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {HEADING_STYLES.map((hs) => (
              <button
                key={hs.id}
                type="button"
                onClick={() => updateCustom({ headingStyle: hs.id })}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  customization.headingStyle === hs.id
                    ? 'bg-indigo-900 text-white border-indigo-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {hs.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-600 mb-1">
            <span>Base Font Size</span>
            <span className="font-semibold text-indigo-900 tabular-nums">{customization.fontSize.toFixed(1)} pt</span>
          </div>
          <input
            type="range"
            min={8.5}
            max={12}
            step={0.5}
            value={customization.fontSize}
            onChange={(e) => updateCustom({ fontSize: Number(e.target.value) })}
            className="w-full accent-indigo-700"
          />
        </div>
      </div>

      {/* Layout & Spacing */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3.5">
        <h3 className="text-sm font-semibold text-slate-900">Spacing &amp; Layout</h3>

        <div>
          <div className="flex justify-between text-xs text-slate-600 mb-1">
            <span>Section Spacing</span>
            <span className="font-semibold text-indigo-900 tabular-nums">{customization.sectionSpacing} px</span>
          </div>
          <input
            type="range"
            min={8}
            max={28}
            step={2}
            value={customization.sectionSpacing}
            onChange={(e) => updateCustom({ sectionSpacing: Number(e.target.value) })}
            className="w-full accent-indigo-700"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-600 mb-1">
            <span>Line Spacing</span>
            <span className="font-semibold text-indigo-900 tabular-nums">{customization.lineSpacing.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min={1.2}
            max={1.75}
            step={0.05}
            value={customization.lineSpacing}
            onChange={(e) => updateCustom({ lineSpacing: Number(e.target.value) })}
            className="w-full accent-indigo-700"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-600 mb-1">
            <span>Page Margins</span>
            <span className="font-semibold text-indigo-900 tabular-nums">{customization.pageMargin} px</span>
          </div>
          <input
            type="range"
            min={20}
            max={54}
            step={2}
            value={customization.pageMargin}
            onChange={(e) => updateCustom({ pageMargin: Number(e.target.value) })}
            className="w-full accent-indigo-700"
          />
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
            <span>Show Profile Photo</span>
            <input
              type="checkbox"
              checked={customization.showPhoto}
              onChange={(e) => updateCustom({ showPhoto: e.target.checked })}
              className="rounded border-slate-300 text-indigo-700"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-slate-700 cursor-pointer">
            <span>Show Skill Proficiency Bars</span>
            <input
              type="checkbox"
              checked={customization.showSkillProficiency}
              onChange={(e) => updateCustom({ showSkillProficiency: e.target.checked })}
              className="rounded border-slate-300 text-indigo-700"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
