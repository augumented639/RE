import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Download,
  FileEdit,
  FolderOpen,
  LayoutTemplate,
  ListOrdered,
  Loader2,
  Palette,
  Printer,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { getTemplateById } from '../../data/templates';
import type { ResumeData } from '../../types/resume';
import { exportResumeToPdf } from '../../utils/pdfExport';
import { calculateCompletion, validateResumeData } from '../../utils/resumeLogic';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { TemplateRenderer } from '../templates/TemplateRenderer';
import { ContentForm } from './ContentForm';
import { DesignPanel } from './DesignPanel';
import { DraftsModal } from './DraftsModal';

interface ResumeEditorProps {
  drafts: ResumeData[];
  activeResume: ResumeData;
  onUpdateResume: (updater: (prev: ResumeData) => ResumeData) => void;
  onBackHome: () => void;
  onOpenTemplates: () => void;
  onSelectDraft: (id: string) => void;
  onCreateBlank: () => void;
  onLoadSample: () => void;
  onDuplicateDraft: (id: string) => void;
  onDeleteDraft: (id: string) => void;
  onResetCurrent: () => void;
  onClearAllInfo: () => void;
  onImportResume: (imported: ResumeData, message: string) => void;
  onNotify: (text: string, tone?: 'success' | 'info' | 'error') => void;
}

type EditorTab = 'content' | 'design' | 'sections';

export const ResumeEditor: React.FC<ResumeEditorProps> = ({
  drafts,
  activeResume,
  onUpdateResume,
  onBackHome,
  onOpenTemplates,
  onSelectDraft,
  onCreateBlank,
  onLoadSample,
  onDuplicateDraft,
  onDeleteDraft,
  onResetCurrent,
  onClearAllInfo,
  onImportResume,
  onNotify,
}) => {
  const [tab, setTab] = useState<EditorTab>('content');
  const [mobileView, setMobileView] = useState<'edit' | 'preview'>('edit');
  const [zoom, setZoom] = useState(0.76);
  const [exporting, setExporting] = useState(false);
  const [draftsOpen, setDraftsOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<{
    open: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({ open: false, title: '', message: '', onConfirm: () => {} });

  const paperRef = useRef<HTMLDivElement | null>(null);
  const previewPaneRef = useRef<HTMLDivElement | null>(null);

  const errors = useMemo(() => validateResumeData(activeResume), [activeResume]);
  const completion = useMemo(() => calculateCompletion(activeResume), [activeResume]);
  const activeTemplate = useMemo(
    () => getTemplateById(activeResume.templateId),
    [activeResume.templateId],
  );

  // Compute responsive fit zoom for A4 preview panel
  useEffect(() => {
    const el = previewPaneRef.current;
    if (!el) return;
    const fit = () => {
      const available = el.clientWidth - 48;
      if (available > 120) {
        const computed = Math.min(0.95, Math.max(0.42, available / 794));
        setZoom(Number(computed.toFixed(2)));
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mobileView]);

  const handleRequestDelete = (title: string, message: string, onConfirm: () => void) => {
    setConfirmState({ open: true, title, message, onConfirm });
  };

  const handleDownloadPdf = async () => {
    if (!paperRef.current) return;
    setExporting(true);
    try {
      await exportResumeToPdf(
        paperRef.current,
        activeResume.personal.fullName || activeResume.draftName || 'resume',
      );
      onNotify('PDF downloaded in A4 format with clickable links.', 'success');
    } catch {
      onNotify('PDF download encountered an issue. You can also use Print to save as PDF.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F3F9] text-slate-900">
      {/* Editor Top Toolbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 no-print">
        <div className="px-3 sm:px-5 h-15 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-1 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              aria-label="Back to homepage"
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-indigo-950 transition-colors shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4.5 h-4.5" />
            </button>
            <div className="flex-1 min-w-0">
              <label htmlFor="draft-name-input" className="sr-only">
                Resume draft title
              </label>
              <input
                id="draft-name-input"
                type="text"
                value={activeResume.draftName}
                onChange={(e) =>
                  onUpdateResume((prev) => ({ ...prev, draftName: e.target.value }))
                }
                className="text-sm font-semibold text-slate-900 bg-transparent border border-transparent hover:border-slate-200 focus:border-indigo-500 focus:bg-slate-50 rounded-md px-1.5 sm:px-2 py-0.5 w-full max-w-[260px] truncate focus:outline-none"
              />
              <div className="px-2 text-[11px] text-slate-500 truncate hidden sm:block">
                {activeTemplate.name} · Auto-saved locally
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenTemplates}
              aria-label="Browse templates"
              title="Browse templates"
              className="px-2.5 sm:px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <LayoutTemplate className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden md:inline">Templates</span>
            </button>

            <button
              type="button"
              onClick={() => setDraftsOpen(true)}
              aria-label="Open drafts and files"
              title="Drafts and files"
              className="px-2.5 sm:px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden md:inline">Drafts &amp; Files</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              aria-label="Print resume"
              title="Print or save vector PDF"
              className="hidden sm:flex px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>

            <button
              type="button"
              disabled={exporting}
              onClick={handleDownloadPdf}
              className="px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-indigo-900 hover:bg-indigo-800 disabled:opacity-70 rounded-lg flex items-center gap-1.5 whitespace-nowrap shadow-sm cursor-pointer"
            >
              {exporting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              {exporting ? 'Exporting...' : 'Download PDF'}
            </button>
          </div>
        </div>

        {/* Mobile Edit / Preview Switcher */}
        <div className="lg:hidden px-3 pb-2.5 flex items-center gap-2 border-t border-slate-100 pt-2">
          <div className="grid grid-cols-2 w-full bg-slate-100 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setMobileView('edit')}
              className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mobileView === 'edit' ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-600'
              }`}
            >
              Edit Resume
            </button>
            <button
              type="button"
              onClick={() => setMobileView('preview')}
              className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mobileView === 'preview' ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-600'
              }`}
            >
              Live Preview
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row lg:h-[calc(100vh-60px)] overflow-hidden no-print">
        {/* LEFT PANEL: Editing Form */}
        <aside
          className={`${
            mobileView === 'edit' ? 'flex' : 'hidden'
          } lg:flex flex-col w-full lg:w-[460px] xl:w-[500px] shrink-0 bg-[#F8F9FC] border-r border-slate-200 overflow-hidden`}
        >
          {/* Completion Indicator */}
          <div className="px-4 pt-3.5 pb-3 bg-white border-b border-slate-200 space-y-2.5">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-medium text-slate-700">Resume completion</span>
                <span className="font-semibold text-indigo-900 tabular-nums">
                  {completion.percentage}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-700 rounded-full transition-all duration-300"
                  style={{ width: `${completion.percentage}%` }}
                />
              </div>
              {completion.missingItems.length > 0 && (
                <p className="mt-1 text-[11px] text-slate-500 truncate">
                  Next: {completion.missingItems.slice(0, 2).join(', ')}
                </p>
              )}
            </div>

            {/* Panel Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg" role="tablist" aria-label="Editor tabs">
              {[
                { id: 'content' as const, label: 'Content', icon: FileEdit },
                { id: 'design' as const, label: 'Design', icon: Palette },
                { id: 'sections' as const, label: 'Sections', icon: ListOrdered },
              ].map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.id)}
                    className={`py-1.5 px-2 rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Form / Design Body */}
          <div className="flex-1 overflow-y-auto px-4 pt-3.5 clean-scroll">
            {tab === 'content' ? (
              <ContentForm
                resume={activeResume}
                errors={errors}
                onChange={onUpdateResume}
                onRequestDelete={handleRequestDelete}
              />
            ) : (
              <DesignPanel
                resume={activeResume}
                onChange={onUpdateResume}
                onOpenTemplateLibrary={onOpenTemplates}
                mode={tab}
              />
            )}
          </div>
        </aside>

        {/* RIGHT PANEL: Real-time A4 Preview */}
        <section
          ref={previewPaneRef}
          aria-label="Live resume preview"
          className={`${
            mobileView === 'preview' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col bg-[#E9EDF5] overflow-hidden relative`}
        >
          {/* Zoom Toolbar */}
          <div className="h-11 px-4 bg-[#E9EDF5]/95 border-b border-slate-300/60 flex items-center justify-between text-xs text-slate-600 shrink-0">
            <div className="flex items-center gap-2">
              <span className="font-medium text-slate-800">{activeTemplate.name}</span>
              <span aria-hidden="true">·</span>
              <span>A4 (210 × 297 mm)</span>
              {activeTemplate.atsFriendly && (
                <>
                  <span aria-hidden="true" className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline text-indigo-800 font-medium">ATS-Friendly</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Zoom out preview"
                onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))))}
                className="p-1.5 rounded-md hover:bg-white/80 text-slate-700 cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="w-11 text-center font-semibold text-slate-800 tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in preview"
                onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
                className="p-1.5 rounded-md hover:bg-white/80 text-slate-700 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-5 sm:p-8 flex justify-center items-start clean-scroll">
            <div
              style={{
                width: `${Math.round(794 * zoom)}px`,
                flexShrink: 0,
              }}
            >
              <div
                className="shadow-2xl bg-white"
                style={{
                  width: '794px',
                  transform: `scale(${zoom})`,
                  transformOrigin: 'top left',
                }}
              >
                <TemplateRenderer
                  resume={activeResume}
                  paperRef={paperRef}
                  showPageGuides
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Print-Only Vector A4 Output */}
      <div className="hidden print-only-canvas">
        <TemplateRenderer resume={activeResume} />
      </div>

      {/* Drafts & Backup Modal */}
      <DraftsModal
        open={draftsOpen}
        drafts={drafts}
        activeDraftId={activeResume.id}
        activeResume={activeResume}
        onClose={() => setDraftsOpen(false)}
        onSelectDraft={onSelectDraft}
        onCreateBlank={onCreateBlank}
        onLoadSample={onLoadSample}
        onDuplicateDraft={onDuplicateDraft}
        onDeleteDraft={(id) => {
          const target = drafts.find((d) => d.id === id);
          handleRequestDelete(
            'Delete saved draft?',
            `Permanently remove "${target?.draftName || 'Untitled Resume'}" from browser storage?`,
            () => onDeleteDraft(id),
          );
        }}
        onResetCurrent={() =>
          handleRequestDelete(
            'Reset to sample data?',
            'This will replace the current draft content and styling with the sample engineer resume.',
            onResetCurrent,
          )
        }
        onClearAllInfo={() =>
          handleRequestDelete(
            'Clear all resume fields?',
            'This removes all personal details, experience, education, and additional entries from this draft.',
            onClearAllInfo,
          )
        }
        onImportResume={onImportResume}
        onNotify={onNotify}
      />

      <ConfirmDialog
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel="Delete"
        onConfirm={() => {
          confirmState.onConfirm();
          setConfirmState((prev) => ({ ...prev, open: false }));
        }}
        onCancel={() => setConfirmState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
};
