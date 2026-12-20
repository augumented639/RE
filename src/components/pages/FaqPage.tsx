import React, { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory } from '../../data/seoContent';
import { getTemplateById } from '../../data/templates';
import { buildFaqSchema, filterFaqItems, usePageSeo } from '../../utils/seo';

interface FaqPageProps {
  onBackHome: () => void;
  onExploreTemplates: () => void;
  onOpenGuides: () => void;
  onStartBuilding: (templateId?: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({
  onBackHome,
  onExploreTemplates,
  onOpenGuides,
  onStartBuilding,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FaqCategory | 'All'>('All');
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(['resume-vs-cv', 'what-is-ats', 'using-ai-resume-writing']),
  );

  const faqSchema = useMemo(() => buildFaqSchema(FAQ_ITEMS), []);

  usePageSeo({
    title: 'Resume, CV & AI FAQ – FolioDraft Help Center',
    description:
      'Find clear answers about resume vs. CV formats, ATS and AI screening, keyword tips, Indian and international CVs, and PDF export privacy.',
    pathQuery: '?view=faq',
    jsonLd: faqSchema,
  });

  const filtered = useMemo(
    () => filterFaqItems(FAQ_ITEMS, query, category),
    [query, category],
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const allVisibleExpanded =
    filtered.length > 0 && filtered.every((item) => openIds.has(item.id));

  const toggleAllVisible = () => {
    if (allVisibleExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(filtered.map((item) => item.id)));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6FA] text-slate-900">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={onBackHome}
            className="text-lg font-extrabold tracking-tight text-indigo-950 whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            FolioDraft
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Primary">
            <button type="button" onClick={onBackHome} className="hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              Home
            </button>
            <button type="button" onClick={onExploreTemplates} className="hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              Templates
            </button>
            <button type="button" onClick={onOpenGuides} className="hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              Guides
            </button>
            <span className="text-indigo-900 font-semibold whitespace-nowrap shrink-0" aria-current="page">
              FAQ
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onStartBuilding()}
            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-900 hover:bg-indigo-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Create My Resume
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo-700 mb-2">
            Help Center · {FAQ_ITEMS.length} Questions
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-3" style={{ textWrap: 'balance' }}>
            Resume, CV &amp; AI Screening FAQ
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Straightforward answers covering resume vs. CV rules, ATS parsing, AI screening and writing practices, Indian and international standards, and private PDF export.
          </p>
        </div>

        {/* Search & Category Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="faq-search" className="sr-only">
                Search resume, CV, and AI questions
              </label>
              <input
                id="faq-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g. ATS, AI keywords, Indian CV, PDF links)..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear FAQ search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {filtered.length > 0 && (
              <button
                type="button"
                onClick={toggleAllVisible}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {allVisibleExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 clean-scroll" role="tablist" aria-label="FAQ categories">
            {FAQ_CATEGORIES.map((cat) => {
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

        <p className="text-xs text-slate-500 mb-4 tabular-nums">
          Showing {filtered.length} of {FAQ_ITEMS.length} questions
        </p>

        {/* Accordion List */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <h2 className="text-lg font-semibold text-slate-900 mb-1.5">
              No matching questions found
            </h2>
            <p className="text-sm text-slate-600 mb-5">
              Try a broader term like &ldquo;ATS&rdquo;, &ldquo;AI&rdquo;, &ldquo;PDF&rdquo;, or &ldquo;photo&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-indigo-900 hover:bg-indigo-800 rounded-lg cursor-pointer"
            >
              Show All Questions
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
            {filtered.map((item) => {
              const isOpen = openIds.has(item.id);
              const tpl = item.relatedTemplateId ? getTemplateById(item.relatedTemplateId) : null;
              return (
                <article key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium text-indigo-700 mb-1">
                        {item.category}
                      </span>
                      <h2 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                        {item.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed space-y-3">
                      <p>{item.answer}</p>
                      {tpl && (
                        <button
                          type="button"
                          onClick={() => onStartBuilding(tpl.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-800 hover:text-indigo-950 cursor-pointer"
                        >
                          Try the {tpl.name} template
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Cross-link CTA */}
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 mb-1.5">Read our in-depth career guides</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Step-by-step advice on resume vs. CV rules, passing AI screening, before-and-after bullet writing, and A4 checklists.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenGuides}
              className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-800 hover:text-indigo-950 cursor-pointer"
            >
              Browse Resume &amp; CV Guides
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-indigo-950 text-white rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold mb-1.5">Ready to build yours?</h2>
              <p className="text-sm text-indigo-200 leading-relaxed">
                Pick from 25 distinct A4 templates and edit your resume beside a live preview with instant PDF download.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartBuilding()}
              className="self-start px-5 py-2.5 rounded-xl text-sm font-semibold text-indigo-950 bg-white hover:bg-indigo-50 transition-colors cursor-pointer"
            >
              Open Resume Editor
            </button>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-indigo-950" style={{ fontFamily: 'var(--font-display)' }}>
              FolioDraft
            </span>
            <span aria-hidden="true">·</span>
            <span>Professional Resume &amp; CV Builder</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={onBackHome} className="hover:text-indigo-900 cursor-pointer">
              Home
            </button>
            <button type="button" onClick={onExploreTemplates} className="hover:text-indigo-900 cursor-pointer">
              Templates
            </button>
            <button type="button" onClick={onOpenGuides} className="hover:text-indigo-900 cursor-pointer">
              Guides
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
