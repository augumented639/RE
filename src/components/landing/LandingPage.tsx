import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Download,
  FileCheck2,
  LayoutTemplate,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import { HERO_DESK_URL } from '../../data/sampleData';
import { TEMPLATES } from '../../data/templates';
import type { ResumeData, TemplateCategory, TemplateDefinition } from '../../types/resume';
import { TemplateCard } from '../templates/TemplateCard';
import { TemplateRenderer } from '../templates/TemplateRenderer';

interface LandingPageProps {
  sampleResume: ResumeData;
  onStartBuilding: (templateId?: string) => void;
  onExploreTemplates: (category?: TemplateCategory | 'All') => void;
  onPreviewTemplate: (template: TemplateDefinition) => void;
  onOpenFaq: () => void;
  onOpenGuides: () => void;
}

const FEATURED_IDS = [
  'modern-indigo',
  'executive-masthead',
  'ats-precision',
  'minimalist-atelier',
  'software-terminal',
  'indian-biodata',
];

const POPULAR_CATEGORIES: Array<{ label: TemplateCategory; note: string }> = [
  { label: 'ATS-Friendly', note: 'Linear parsing-safe structure' },
  { label: 'Modern', note: 'Clean sidebar & accent balance' },
  { label: 'Executive', note: 'Leadership & boardroom masthead' },
  { label: 'Software Developer', note: 'Projects & stack matrix' },
  { label: 'Fresher', note: 'Degree & internships first' },
  { label: 'Corporate', note: 'Crisp enterprise ledger' },
  { label: 'Creative', note: 'Editorial offset hierarchy' },
  { label: 'Indian Job', note: 'Photo, table & declaration' },
  { label: 'Academic CV', note: 'Publications & research focus' },
  { label: 'Minimalist', note: 'Quiet Swiss whitespace' },
  { label: 'Healthcare', note: 'Credentials & clinical clarity' },
  { label: 'International', note: 'Global dossier format' },
];

const FAQ_ITEMS = [
  {
    q: 'Are the resume templates compatible with Applicant Tracking Systems (ATS)?',
    a: 'Yes. Over 19 of our 25 templates use clean single-column or linearly structured reading order without decorative text graphics, making them easy for recruitment software to scan. Use the ATS-Friendly filter inside the Template Library to browse them immediately.',
  },
  {
    q: 'Can I customize colors, typography, spacing, and section order?',
    a: 'Every template lets you change primary and secondary colors, choose from 10 curated fonts, adjust font size, line height, section spacing, page margins, heading styles, profile photo visibility, and drag-and-drop section order in real time.',
  },
  {
    q: 'Does the downloaded PDF preserve clickable links and A4 sizing?',
    a: 'Yes. Our PDF exporter renders exact A4 portrait pages (210 × 297 mm), supports multi-page resumes without clipping content, and attaches clickable links for your email, phone number, LinkedIn profile, and portfolio URL. You can also use native Print for vector browser PDF output.',
  },
  {
    q: 'Where is my resume data stored?',
    a: 'Your drafts are saved locally in your browser via LocalStorage, so your work persists across reloads without creating an account or uploading personal details to a server. You can also export and re-import your resume as JSON at any time.',
  },
  {
    q: 'Can I create a blank resume or import an existing PDF?',
    a: 'Inside the editor, open the Drafts & Files menu to start from a blank canvas, load sample data, duplicate an existing draft, import a FolioDraft JSON backup, or upload an existing PDF resume to extract contact details and summary text automatically.',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  sampleResume,
  onStartBuilding,
  onExploreTemplates,
  onPreviewTemplate,
  onOpenFaq,
  onOpenGuides,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredTemplates = useMemo(
    () => FEATURED_IDS.map((id) => TEMPLATES.find((t) => t.id === id)).filter(Boolean) as TemplateDefinition[],
    [],
  );

  const heroResume = useMemo<ResumeData>(
    () => ({
      ...sampleResume,
      templateId: 'modern-indigo',
    }),
    [sampleResume],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6FA] text-slate-900">
      {/* Top Bar Contract: Brand | 4 single-line links | 1 primary CTA */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-extrabold tracking-tight text-indigo-950 whitespace-nowrap shrink-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            FolioDraft
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600" aria-label="Primary">
            <button
              type="button"
              onClick={() => onExploreTemplates('All')}
              className="hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Templates
            </button>
            <button
              type="button"
              onClick={onOpenGuides}
              className="hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Guides
            </button>
            <button
              type="button"
              onClick={onOpenFaq}
              className="hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              FAQ
            </button>
            <a href="#how-it-works" className="hover:text-indigo-900 transition-colors whitespace-nowrap shrink-0">
              How It Works
            </a>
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

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-white border-b border-slate-200/80 overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              className="lg:col-span-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-sm font-medium text-indigo-700 mb-4">
                25 A4 Resume &amp; CV Templates · Local Drafts · Instant PDF
              </p>

              <h1
                className="font-extrabold tracking-tight text-slate-950 leading-[1.08] mb-5"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.65rem)', textWrap: 'balance' }}
              >
                Build Your Professional Resume in Minutes
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Choose from 25 distinct layouts crafted for freshers, software engineers, executives, and international roles. Edit your details beside a live A4 preview, tailor colors and spacing, and export a clean PDF with clickable links.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onStartBuilding()}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-900 hover:bg-indigo-800 shadow-sm transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  Create My Resume
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onExploreTemplates('All')}
                  className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Explore Templates
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
                <span>No sign-up required</span>
                <span aria-hidden="true">·</span>
                <span>A4 single &amp; multi-page support</span>
                <span aria-hidden="true">·</span>
                <span>Saved privately in your browser</span>
              </div>
            </motion.div>

            {/* Realistic Live Resume Preview Visual */}
            <motion.div
              className="lg:col-span-6 relative flex justify-center lg:justify-end"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative w-full max-w-[520px] flex justify-center">
                <div className="absolute -inset-6 bg-gradient-to-br from-indigo-100/80 via-slate-100 to-purple-100/70 rounded-3xl blur-xl pointer-events-none" />
                <div
                  className="relative bg-white rounded-lg shadow-2xl border border-slate-200/90 overflow-hidden"
                  style={{ width: '420px', height: '594px' }}
                >
                  <div
                    style={{
                      width: '794px',
                      transform: 'scale(0.529)',
                      transformOrigin: 'top left',
                      pointerEvents: 'none',
                    }}
                    aria-hidden="true"
                  >
                    <TemplateRenderer resume={heroResume} templateIdOverride="modern-indigo" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Templates Showcase */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo-700 mb-2">
                Template Library
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Genuinely distinct layouts for every career path
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onExploreTemplates('All')}
              className="text-sm font-semibold text-indigo-800 hover:text-indigo-950 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              View all 25 templates
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTemplates.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                template={tpl}
                sampleResume={sampleResume}
                onSelect={(id) => onStartBuilding(id)}
                onPreview={onPreviewTemplate}
              />
            ))}
          </div>
        </section>

        {/* Popular Categories */}
        <section id="categories" className="bg-white border-y border-slate-200/80 py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo-700 mb-2">
                Popular Categories
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight mb-2">
                Browse by role, experience level, or region
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Select any category below to filter our 25-template library and jump straight into the editor.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {POPULAR_CATEGORIES.map((cat) => (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => onExploreTemplates(cat.label)}
                  className="text-left p-5 rounded-xl bg-[#F8F9FC] hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-300 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-sm font-semibold text-slate-900 group-hover:text-indigo-900">
                      {cat.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-700 transition-transform group-hover:translate-x-0.5" />
                  </div>
                  <p className="text-xs text-slate-500">{cat.note}</p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo-700 mb-2">
                  How It Works
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight mb-4">
                  From blank page to print-ready A4 PDF in three steps
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
                  Every edit reflects instantly on an accurate A4 sheet so you never guess how your margins, headings, or page breaks will print.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10]">
                <img
                  src={HERO_DESK_URL}
                  alt="Printed A4 resume layout resting on a clean architectural desk"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center divide-y divide-slate-200 bg-white rounded-2xl border border-slate-200 px-6 sm:px-8 py-2">
              {[
                {
                  step: '01',
                  title: 'Pick a layout tailored to your field',
                  desc: 'Compare 25 genuinely different architectures—single-column ATS sheets, two-column modern sidebars, serif academic CVs, Indian job tables, and executive mastheads.',
                },
                {
                  step: '02',
                  title: 'Fill in sections and reorder freely',
                  desc: 'Add multiple work roles, education entries, projects, certifications, awards, volunteer work, references, or custom sections. Drag and drop any section into your preferred order.',
                },
                {
                  step: '03',
                  title: 'Customize styling and export crisp PDF',
                  desc: 'Fine-tune colors, fonts, spacing, and margins. Download a high-resolution A4 PDF with clickable links, print cleanly, or back up your draft as JSON.',
                },
              ].map((item) => (
                <div key={item.step} className="py-7 flex gap-5 items-start">
                  <span className="text-xl font-extrabold text-indigo-700 tabular-nums shrink-0 pt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1.5">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features & Benefits Bento Grid */}
        <section className="bg-white border-y border-slate-200/80 py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo-700 mb-2">
                Features &amp; Benefits
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Engineered for precision typography and reliable exports
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2 p-7 rounded-2xl bg-[#F8F9FC] border border-slate-200">
                <LayoutTemplate className="w-5 h-5 text-indigo-800 mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Real-time A4 pagination and overflow protection
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                  See exact 210 × 297 mm proportions while you type. When your resume expands onto a second page, clear page-break guides mark the boundary so entries never slice awkwardly in half during export.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#F8F9FC] border border-slate-200">
                <FileCheck2 className="w-5 h-5 text-indigo-800 mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">ATS-friendly filtering</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Filter for clean, linear templates built to parse reliably through corporate hiring portals.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#F8F9FC] border border-slate-200">
                <Palette className="w-5 h-5 text-indigo-800 mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Full visual controls</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Swap 8 curated color palettes, pick custom hex colors, choose from 10 font families, and tune spacing and heading rules.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#F8F9FC] border border-slate-200">
                <Download className="w-5 h-5 text-indigo-800 mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">PDF with clickable links</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every email, phone number, LinkedIn URL, and portfolio link remains clickable inside the downloaded PDF.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-[#F8F9FC] border border-slate-200">
                <SlidersHorizontal className="w-5 h-5 text-indigo-800 mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">JSON &amp; PDF import</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Save unlimited drafts locally, duplicate versions per job role, back up to JSON, or pull text from an existing PDF.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-indigo-950 text-white flex items-start gap-4">
                <ShieldCheck className="w-5 h-5 text-indigo-300 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-semibold mb-1">Private by default</h3>
                  <p className="text-sm text-indigo-200 leading-relaxed">
                    Your contact details, work history, and references remain strictly in your own browser storage with zero server uploads required.
                  </p>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-slate-200 flex items-start gap-4">
                <Smartphone className="w-5 h-5 text-indigo-800 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-base font-semibold text-slate-900 mb-1">Built for desktop and mobile</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Work side by side on wide monitors or switch seamlessly between Edit and Preview tabs on tablets and phones.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-4xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-indigo-700 mb-2">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Frequently asked questions
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Link to full SEO FAQ & Guides */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm">
            <button
              type="button"
              onClick={onOpenFaq}
              className="font-semibold text-indigo-800 hover:text-indigo-950 inline-flex items-center gap-1.5 cursor-pointer"
            >
              View all 20 Resume, CV &amp; AI FAQs
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenGuides}
              className="font-medium text-slate-600 hover:text-indigo-900 cursor-pointer"
            >
              Read Resume &amp; CV Guides
            </button>
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 p-8 sm:p-10 rounded-2xl bg-indigo-950 text-white text-center">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
              Ready to draft your next resume?
            </h2>
            <p className="text-sm sm:text-base text-indigo-200 max-w-xl mx-auto mb-6">
              Start with our sample engineer profile to test every layout or open a blank A4 sheet right away.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onStartBuilding()}
                className="px-6 py-3 rounded-xl text-sm font-semibold text-indigo-950 bg-white hover:bg-indigo-50 transition-colors cursor-pointer"
              >
                Create My Resume
              </button>
              <button
                type="button"
                onClick={() => onExploreTemplates('All')}
                className="px-6 py-3 rounded-xl text-sm font-semibold text-white border border-indigo-700 hover:bg-indigo-900 transition-colors cursor-pointer"
              >
                Browse All 25 Templates
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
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
            <button type="button" onClick={() => onExploreTemplates('All')} className="hover:text-indigo-900 cursor-pointer">
              Templates
            </button>
            <button type="button" onClick={onOpenGuides} className="hover:text-indigo-900 cursor-pointer">
              Guides
            </button>
            <button type="button" onClick={onOpenFaq} className="hover:text-indigo-900 cursor-pointer">
              FAQ
            </button>
            <a href="#categories" className="hover:text-indigo-900">
              Categories
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
