import React, { useMemo } from 'react';
import { Eye } from 'lucide-react';
import type { ResumeData, TemplateDefinition } from '../../types/resume';
import { TemplateRenderer } from './TemplateRenderer';

interface TemplateCardProps {
  template: TemplateDefinition;
  sampleResume: ResumeData;
  isSelected?: boolean;
  onSelect: (templateId: string) => void;
  onPreview: (template: TemplateDefinition) => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  sampleResume,
  isSelected = false,
  onSelect,
  onPreview,
}) => {
  const previewResume = useMemo<ResumeData>(
    () => ({
      ...sampleResume,
      templateId: template.id,
      customization: {
        ...sampleResume.customization,
        primaryColor: template.defaultPrimary,
        secondaryColor: template.defaultSecondary,
        fontFamily: template.defaultFont,
        headingStyle: template.defaultHeadingStyle,
        showPhoto: template.supportsPhoto,
      },
    }),
    [sampleResume, template],
  );

  // 794px * 0.34 ≈ 270px wide live scaled preview
  const scale = 0.335;

  return (
    <article
      className={`group flex flex-col bg-white rounded-xl border transition-all duration-200 overflow-hidden ${
        isSelected
          ? 'border-indigo-600 ring-2 ring-indigo-600/20 shadow-md'
          : 'border-slate-200 hover:border-indigo-300 hover:shadow-lg'
      }`}
    >
      <div className="relative bg-slate-100/90 px-4 pt-4 pb-3 flex justify-center overflow-hidden">
        <div
          className="relative bg-white shadow-sm rounded-[2px] overflow-hidden border border-slate-200/80 transition-transform duration-200 group-hover:-translate-y-0.5"
          style={{ width: `${Math.round(794 * scale)}px`, height: '340px' }}
        >
          <div
            style={{
              width: '794px',
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          >
            <TemplateRenderer resume={previewResume} templateIdOverride={template.id} />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white via-white/75 to-transparent pointer-events-none" />
        </div>

        <button
          type="button"
          onClick={() => onPreview(template)}
          aria-label={`Preview ${template.name} template`}
          className="absolute inset-x-4 bottom-5 py-2 px-3 rounded-lg bg-slate-900/90 text-white text-xs font-medium flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5" />
          Preview
        </button>
      </div>

      <div className="flex flex-col flex-1 p-4 border-t border-slate-100">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
          <span>{template.category}</span>
          {template.atsFriendly && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-indigo-700 font-medium">ATS-Friendly</span>
            </>
          )}
        </div>

        <h3 className="text-[15px] font-semibold text-slate-900 leading-snug mb-1">
          {template.name}
        </h3>

        <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2 flex-1">
          {template.description}
        </p>

        <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onSelect(template.id)}
            className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold text-white bg-indigo-900 hover:bg-indigo-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isSelected ? 'Continue Editing' : 'Select Template'}
          </button>
          <button
            type="button"
            onClick={() => onPreview(template)}
            className="py-2 px-3 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Preview
          </button>
        </div>
      </div>
    </article>
  );
};
