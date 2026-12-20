import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { RESUME_GUIDES, type ResumeGuide } from '../../data/seoContent';
import { buildGuideSchema, buildWebAppSchema, usePageSeo } from '../../utils/seo';

interface GuidesPageProps {
  initialGuideId?: string | null;
  onBackHome: () => void;
  onExploreTemplates: () => void;
  onOpenFaq: () => void;
  onStartBuilding: (templateId?: string) => void;
}

export const GuidesPage: React.FC<GuidesPageProps> = ({
  initialGuideId = null,
  onBackHome,
  onExploreTemplates,
  onOpenFaq,
  onStartBuilding,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(initialGuideId);

  const activeGuide: ResumeGuide | null = useMemo(
    () => (selectedId ? RESUME_GUIDES.find((g) => g.id === selectedId) || null : null),
    [selectedId],
  );

  const seoConfig = useMemo(() => {
    const base = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'https://foliodraft.app/';
    if (activeGuide) {
      const pathQuery = `?view=guides&guide=${encodeURIComponent(activeGuide.id)}`;
      return {
        title: `${activeGuide.title} – FolioDraft`,
        description: activeGuide.metaDescription,
        pathQuery,
        jsonLd: buildGuideSchema(activeGuide, `${base}${pathQuery}`),
      };
    }
    return {
      title: 'Resume, CV & AI Writing Guides – FolioDraft',
      description:
        'Practical guides on resume vs. CV rules, ATS-friendly formatting, writing authentic AI-assisted bullets, and A4 checklists for global job seekers.',
      pathQuery: '?view=guides',
      jsonLd: buildWebAppSchema(`${base}?view=guides`),
    };
  }, [activeGuide]);

  usePageSeo(seoConfig);

  const selectGuide = (id: string | null) => {
    setSelectedId(id);
    if (typeof window !== 'undefined') {
      const nextUrl = id ? `?view=guides&guide=${encodeURIComponent(id)}` : '?view=guides';
      window.history.replaceState({}, '', nextUrl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
            <span className="text-indigo-900 font-semibold whitespace-nowrap shrink-0" aria-current="page">
              Guides
            </span>
            <button type="button" onClick={onOpenFaq} className="hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              FAQ
            </button>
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
        {activeGuide ? (
          <article className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-12">
            <button
              type="button"
              onClick={() => selectGuide(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-900 mb-6 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              All guides
            </button>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
              <span className="text-indigo-700 font-medium">{activeGuide.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeGuide.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {activeGuide.updatedDate}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight mb-4" style={{ textWrap: 'balance' }}>
              {activeGuide.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 pb-8 border-b border-slate-200">
              {activeGuide.excerpt}
            </p>

            <div className="space-y-9 max-w-[70ch]">
              {activeGuide.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl font-bold text-slate-900 mb-3">
                    {section.heading}
                  </h2>
                  <div className="space-y-3 text-[15px] text-slate-700 leading-relaxed">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {section.bullets && (
                    <ul className="mt-4 space-y-2 pl-5 list-disc text-[15px] text-slate-700 leading-relaxed">
                      {section.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {section.example && (
                    <div className="mt-5 grid sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-xs font-semibold text-slate-500 mb-1.5">Before (generic)</div>
                        <p className="text-sm text-slate-600 leading-relaxed">{section.example.before}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200">
                        <div className="text-xs font-semibold text-indigo-800 mb-1.5">After (evidence-led)</div>
                        <p className="text-sm text-slate-800 leading-relaxed">{section.example.after}</p>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500 mb-0.5">Recommended template for this guide</div>
                <div className="text-base font-bold text-slate-900">{activeGuide.recommendedTemplateName}</div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenFaq}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  Read Related FAQ
                </button>
                <button
                  type="button"
                  onClick={() => onStartBuilding(activeGuide.recommendedTemplateId)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-900 hover:bg-indigo-800 flex items-center gap-1.5 cursor-pointer"
                >
                  Use {activeGuide.recommendedTemplateName}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        ) : (
          <>
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo-700 mb-2">
                Career Resources · {RESUME_GUIDES.length} Guides
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-3" style={{ textWrap: 'balance' }}>
                Resume, CV &amp; AI Screening Guides
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Practical playbooks written to help you format A4 resumes cleanly, pass modern ATS and AI screening tools, and turn everyday responsibilities into concrete proof.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {RESUME_GUIDES.map((guide) => (
                <article
                  key={guide.id}
                  className="flex flex-col bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all p-6"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="text-indigo-700 font-medium">{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 leading-snug mb-2.5">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                    {guide.excerpt}
                  </p>
                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => selectGuide(guide.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-800 hover:text-indigo-950 cursor-pointer"
                    >
                      Read guide
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartBuilding(guide.recommendedTemplateId)}
                      className="text-xs font-medium text-slate-500 hover:text-indigo-900 cursor-pointer"
                    >
                      Try {guide.recommendedTemplateName}
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-2xl bg-indigo-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h2 className="text-xl font-bold mb-1">Have a quick question about ATS or AI screening?</h2>
                <p className="text-sm text-indigo-200">
                  Browse 20 focused answers in our searchable Resume, CV &amp; AI FAQ.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenFaq}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-indigo-950 bg-white hover:bg-indigo-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open FAQ Page
              </button>
            </div>
          </>
        )}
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
            <button type="button" onClick={onOpenFaq} className="hover:text-indigo-900 cursor-pointer">
              FAQ
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
