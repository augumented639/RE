import React, { useRef, useState } from 'react';
import {
  Copy,
  Download,
  FileJson,
  FilePlus2,
  FileText,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { getTemplateById } from '../../data/templates';
import type { ResumeData } from '../../types/resume';
import { extractTextFromPdfFile } from '../../utils/pdfExport';
import {
  getSafeFilename,
  parseImportedResumeJson,
  parseResumeTextFallback,
  serializeResumeJson,
} from '../../utils/resumeLogic';

interface DraftsModalProps {
  open: boolean;
  drafts: ResumeData[];
  activeDraftId: string;
  activeResume: ResumeData;
  onClose: () => void;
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

export const DraftsModal: React.FC<DraftsModalProps> = ({
  open,
  drafts,
  activeDraftId,
  activeResume,
  onClose,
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
  const jsonInputRef = useRef<HTMLInputElement | null>(null);
  const pdfInputRef = useRef<HTMLInputElement | null>(null);
  const [pdfBusy, setPdfBusy] = useState(false);

  if (!open) return null;

  const handleExportJson = () => {
    const content = serializeResumeJson(activeResume);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = getSafeFilename(activeResume.draftName || activeResume.personal.fullName, 'json');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify('Resume saved as JSON backup.', 'success');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      const result = parseImportedResumeJson(raw, activeResume);
      if (result.error || !result.resume) {
        onNotify(result.error || 'Could not import JSON file.', 'error');
      } else {
        onImportResume(result.resume, `Imported "${result.resume.draftName}" from JSON.`);
        onClose();
      }
    } catch {
      onNotify('Failed to read the selected JSON file.', 'error');
    }
    e.target.value = '';
  };

  const handleImportPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfBusy(true);
    try {
      const text = await extractTextFromPdfFile(file);
      if (!text.trim()) {
        onNotify('No selectable text was found in that PDF. Try a text-based PDF or JSON import.', 'error');
      } else {
        const parsed = parseResumeTextFallback(text, activeResume);
        onImportResume(parsed, 'Extracted contact details and summary from PDF.');
        onClose();
      }
    } catch {
      onNotify('Could not parse that PDF locally. Please check the file or paste text directly.', 'error');
    } finally {
      setPdfBusy(false);
      e.target.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-[2px] p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drafts-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 id="drafts-modal-title" className="text-lg font-bold text-slate-900">
              Drafts, Import &amp; Backup
            </h2>
            <p className="text-xs text-slate-500">All drafts are stored privately in your browser.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drafts modal"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6 space-y-6 clean-scroll">
          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onCreateBlank();
                onClose();
              }}
              className="p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-left transition-colors cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4 text-indigo-800 mb-1.5" />
              <div className="text-xs font-semibold text-slate-900">Blank Resume</div>
            </button>
            <button
              type="button"
              onClick={() => {
                onLoadSample();
                onClose();
              }}
              className="p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-left transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-indigo-800 mb-1.5" />
              <div className="text-xs font-semibold text-slate-900">Sample Data</div>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-left transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-indigo-800 mb-1.5" />
              <div className="text-xs font-semibold text-slate-900">Save JSON</div>
            </button>
            <button
              type="button"
              onClick={() => jsonInputRef.current?.click()}
              className="p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-left transition-colors cursor-pointer"
            >
              <FileJson className="w-4 h-4 text-indigo-800 mb-1.5" />
              <div className="text-xs font-semibold text-slate-900">Import JSON</div>
            </button>
          </div>

          <input ref={jsonInputRef} type="file" accept="application/json,.json" onChange={handleImportJson} className="hidden" />
          <input ref={pdfInputRef} type="file" accept="application/pdf,.pdf" onChange={handleImportPdf} className="hidden" />

          {/* PDF Import */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-indigo-800 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Import Existing PDF Resume</h3>
                <p className="text-xs text-slate-500">
                  Reads text locally in your browser to pre-fill name, email, phone, links, and summary.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={pdfBusy}
              onClick={() => pdfInputRef.current?.click()}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-indigo-900 hover:bg-indigo-800 disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              {pdfBusy ? 'Reading PDF...' : 'Upload PDF'}
            </button>
          </div>

          {/* Saved Drafts List */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-2.5">
              Saved Drafts ({drafts.length})
            </h3>
            <div className="space-y-2">
              {drafts.map((d) => {
                const isActive = d.id === activeDraftId;
                const tpl = getTemplateById(d.templateId);
                return (
                  <div
                    key={d.id}
                    className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-colors ${
                      isActive ? 'border-indigo-500 bg-indigo-50/40' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDraft(d.id);
                        onClose();
                      }}
                      className="flex-1 text-left min-w-0 cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {d.draftName || d.personal.fullName || 'Untitled Resume'}
                        {isActive && <span className="ml-2 text-xs font-medium text-indigo-700">· Active</span>}
                      </div>
                      <div className="text-xs text-slate-500">
                        {tpl.name} · Updated {new Date(d.updatedAt).toLocaleDateString()}
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onDuplicateDraft(d.id)}
                        aria-label={`Duplicate ${d.draftName}`}
                        title="Duplicate draft"
                        className="p-2 text-slate-500 hover:text-indigo-900 hover:bg-slate-100 rounded-lg cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={drafts.length <= 1}
                        onClick={() => onDeleteDraft(d.id)}
                        aria-label={`Delete ${d.draftName}`}
                        title="Delete draft"
                        className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg disabled:opacity-30 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Maintenance */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onResetCurrent();
                onClose();
              }}
              className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Styling &amp; Demo Data
            </button>
            <button
              type="button"
              onClick={() => {
                onClearAllInfo();
                onClose();
              }}
              className="px-3.5 py-2 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear All Information
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
