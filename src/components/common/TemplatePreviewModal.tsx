import React, { useMemo, useState } from 'react';
import { Check, X } from 'lucide-react';
import { COLOR_PRESETS } from '../../data/templates';
import type { ResumeData, TemplateDefinition } from '../../types/resume';
import { TemplateRenderer } from '../templates/TemplateRenderer';

interface TemplatePreviewModalProps {
  template: TemplateDefinition | null;
  sampleResume: ResumeData;
  onClose: () => void;
  onUseTemplate: (templateId: string, primary?: string, secondary?: string) => void;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  sampleResume,
  onClose,
  onUseTemplate,
}) => {
  const [selectedColorIdx, setSelectedColorIdx] = useState<number | null>(null);

  const activeColors = useMemo(() => {
    if (!template) return { primary: '#1e1b4b', secondary: '#4f46e5' };
    if (selectedColorIdx !== null && COLOR_PRESETS[selectedColorIdx]) {
      return COLOR_PRESETS[selectedColorIdx];
    }
    return { primary: template.defaultPrimary, secondary: template.defaultSecondary };
  }, [template, selectedColorIdx]);

  const previewResume = useMemo<ResumeData | null>(() => {
    if (!template) return null;
    return {
      ...sampleResume,
      templateId: template.id,
      customization: {
        ...sampleResume.customization,
        primaryColor: activeColors.primary,
        secondaryColor: activeColors.secondary,
        fontFamily: template.defaultFont,
        headingStyle: template.defaultHeadingStyle,
        showPhoto: template.supportsPhoto,
      },
    };
  }, [template, sampleResume, activeColors]);

  if (!template || !previewResume) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 backdrop-blur-[2px] p-3 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-slate-200 bg-white">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>{template.category}</span>
              <span aria-hidden="true">·</span>
              <span>{template.atsFriendly ? 'ATS-Friendly' : 'Visual Design'}</span>
              <span aria-hidden="true">·</span>
              <span>{template.defaultFont}</span>
            </div>
            <h2 id="preview-modal-title" className="text-lg font-bold text-slate-900">
              {template.name}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5" aria-label="Color preview swatches">
              {COLOR_PRESETS.slice(0, 6).map((preset, idx) => {
                const active = selectedColorIdx === idx;
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    title={preset.name}
                    aria-label={`Preview with ${preset.name}`}
                    className={`w-6 h-6 rounded-full border transition-transform cursor-pointer flex items-center justify-center ${
                      active ? 'scale-110 border-slate-900 ring-2 ring-slate-200' : 'border-white shadow-sm hover:scale-105'
                    }`}
                    style={{ backgroundColor: preset.primary }}
                  >
                    {active && <Check className="w-3 h-3 text-white" />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                onUseTemplate(template.id, activeColors.primary, activeColors.secondary);
                setSelectedColorIdx(null);
                onClose();
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-indigo-900 hover:bg-indigo-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Use This Template
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedColorIdx(null);
                onClose();
              }}
              aria-label="Close preview"
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-slate-100 p-4 sm:p-8 flex justify-center clean-scroll">
          <div className="shadow-xl bg-white" style={{ width: '794px', minWidth: '794px', height: 'fit-content' }}>
            <TemplateRenderer resume={previewResume} templateIdOverride={template.id} />
          </div>
        </div>

        <div className="px-5 py-3 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>{template.description}</span>
          <span className="text-slate-500">Best for: {template.bestFor}</span>
        </div>
      </div>
    </div>
  );
};
