import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, ShieldCheck, X } from 'lucide-react';
import { TEMPLATE_CATEGORIES, TEMPLATES } from '../../data/templates';
import type { ResumeData, TemplateCategory, TemplateDefinition } from '../../types/resume';
import { filterTemplates } from '../../utils/resumeLogic';
import { TemplateCard } from '../templates/TemplateCard';

interface TemplateLibraryProps {
  sampleResume: ResumeData;
  activeTemplateId: string;
  initialCategory?: TemplateCategory | 'All';
  onBackHome: () => void;
  onSelectTemplate: (templateId: string) => void;
  onPreviewTemplate: (template: TemplateDefinition) => void;
  onOpenEditor: () => void;
}

export const TemplateLibrary: React.FC<TemplateLibraryProps> = ({
  sampleResume,
  activeTemplateId,
  initialCategory = 'All',
  onBackHome,
  onSelectTemplate,
  onPreviewTemplate,
  onOpenEditor,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<TemplateCategory | 'All'>(initialCategory);
  const [atsOnly, setAtsOnly] = useState(false);

  const filtered = useMemo(
    () => filterTemplates(TEMPLATES, query, category, atsOnly),
    [query, category, atsOnly],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6FA] text-slate-900">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>
            <span className="h-5 w-px bg-slate-200" aria-hidden="true" />
            <span className="text-lg font-extrabold tracking-tight text-indigo-950 whitespace-nowrap shrink-0" style={{ fontFamily: 'var(--font-display)' }}>
              FolioDraft
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenEditor}
            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-900 hover:bg-indigo-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Editor
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo-700 mb-2">
              {TEMPLATES.length} Resume &amp; CV Templates
            </p>
            <h1 className="text-3xl font-extrabold text-slate-950 tracking-tight mb-2">
              Choose your resume layout
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Every template features a distinct structural layout, typographic hierarchy, and section arrangement. Click Preview to inspect the full A4 page or switch colors.
            </p>
          </div>
          <p className="text-sm text-slate-500 tabular-nums shrink-0">
            Showing {filtered.length} of {TEMPLATES.length} templates
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-8 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="template-search" className="sr-only">
                Search resume templates
              </label>
              <input
                id="template-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by role, layout style, or category (e.g. Developer, ATS, Indian, Serif)..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setAtsOnly((prev) => !prev)}
              aria-pressed={atsOnly}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium border flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                atsOnly
                  ? 'bg-indigo-900 text-white border-indigo-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              ATS-Friendly Only
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 clean-scroll" role="tablist" aria-label="Template categories">
            {TEMPLATE_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <h2 className="text-lg font-semibold text-slate-900 mb-1.5">
              No matching templates found
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setAtsOnly(false);
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-indigo-900 hover:bg-indigo-800 rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                sampleResume={sampleResume}
                isSelected={tpl.id === activeTemplateId}
                onSelect={onSelectTemplate}
                onPreview={onPreviewTemplate}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
