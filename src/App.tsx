/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { TemplatePreviewModal } from './components/common/TemplatePreviewModal';
import { Toast, type ToastMessage } from './components/common/Toast';
import { ResumeEditor } from './components/editor/ResumeEditor';
import { LandingPage } from './components/landing/LandingPage';
import { TemplateLibrary } from './components/library/TemplateLibrary';
import { FaqPage } from './components/pages/FaqPage';
import { GuidesPage } from './components/pages/GuidesPage';
import { createBlankResume, createSampleResume } from './data/sampleData';
import { getTemplateById } from './data/templates';
import type { AppView, ResumeData, TemplateCategory, TemplateDefinition } from './types/resume';
import { createId } from './utils/resumeLogic';
import { buildWebAppSchema, usePageSeo } from './utils/seo';
import { loadActiveDraftId, loadDrafts, saveActiveDraftId, saveDrafts } from './utils/storage';

function getInitialView(): AppView {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' || params.get('view') === 'editor') {
      return 'editor';
    }
    const v = params.get('view');
    if (v === 'templates' || v === 'faq' || v === 'guides') {
      return v;
    }
  }
  return 'landing';
}

function getInitialGuideId(): string | null {
  if (typeof window !== 'undefined') {
    return new URLSearchParams(window.location.search).get('guide');
  }
  return null;
}

export default function App() {
  const sampleTemplate = useMemo(() => createSampleResume('modern-indigo'), []);
  const [view, setView] = useState<AppView>(getInitialView);
  const [libraryCategory, setLibraryCategory] = useState<TemplateCategory | 'All'>('All');
  const [guideId, setGuideId] = useState<string | null>(getInitialGuideId);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateDefinition | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const navigate = useCallback((nextView: AppView, opts?: { guide?: string | null }) => {
    setView(nextView);
    if (opts && 'guide' in opts) {
      setGuideId(opts.guide ?? null);
    }
    if (typeof window !== 'undefined') {
      const nextUrl =
        nextView === 'landing'
          ? window.location.pathname
          : nextView === 'guides' && opts?.guide
            ? `?view=guides&guide=${encodeURIComponent(opts.guide)}`
            : `?view=${nextView}`;
      window.history.pushState({}, '', nextUrl);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setView(getInitialView());
      setGuideId(getInitialGuideId());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const defaultSeo = useMemo(() => {
    const base = typeof window !== 'undefined' ? window.location.origin + window.location.pathname : 'https://foliodraft.app/';
    if (view === 'templates') {
      return {
        title: '25 ATS-Friendly Resume Templates – FolioDraft',
        description:
          'Browse 25 distinct A4 resume and CV templates for freshers, developers, executives, healthcare, international, and Indian job roles.',
        pathQuery: '?view=templates',
        jsonLd: buildWebAppSchema(`${base}?view=templates`),
      };
    }
    if (view === 'editor') {
      return {
        title: 'Resume Editor & Live A4 Preview – FolioDraft',
        description:
          'Edit your resume beside a real-time A4 preview, reorder sections, customize fonts and colors, and download a PDF with clickable links.',
        pathQuery: '?view=editor',
        jsonLd: buildWebAppSchema(`${base}?view=editor`),
      };
    }
    return {
      title: 'FolioDraft – Resume & CV Builder with 25 ATS Templates',
      description:
        'Create ATS-friendly resumes and CVs with 25 distinct A4 templates, live preview, AI-ready formatting tips, and instant PDF export in FolioDraft.',
      pathQuery: '',
      jsonLd: buildWebAppSchema(base),
    };
  }, [view]);

  usePageSeo({
    ...defaultSeo,
    enabled: view !== 'faq' && view !== 'guides',
  });

  const [drafts, setDrafts] = useState<ResumeData[]>(() => {
    const stored = loadDrafts();
    return stored.length > 0 ? stored : [createSampleResume('modern-indigo')];
  });

  const [activeId, setActiveId] = useState<string>(() => {
    const storedId = loadActiveDraftId();
    const initialList = loadDrafts();
    if (storedId && initialList.some((d) => d.id === storedId)) {
      return storedId;
    }
    return initialList[0]?.id || drafts[0].id;
  });

  const notify = useCallback((text: string, tone: 'success' | 'info' | 'error' = 'info') => {
    const id = createId('toast');
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3400);
  }, []);

  useEffect(() => {
    saveDrafts(drafts);
  }, [drafts]);

  useEffect(() => {
    saveActiveDraftId(activeId);
  }, [activeId]);

  const activeResume = useMemo(
    () => drafts.find((d) => d.id === activeId) || drafts[0],
    [drafts, activeId],
  );

  const updateActiveResume = useCallback(
    (updater: (prev: ResumeData) => ResumeData) => {
      setDrafts((prevList) =>
        prevList.map((draft) => {
          if (draft.id !== activeResume.id) return draft;
          const next = updater(draft);
          return { ...next, updatedAt: new Date().toISOString() };
        }),
      );
    },
    [activeResume.id],
  );

  const applyTemplateAndEdit = useCallback(
    (templateId: string, primaryOverride?: string, secondaryOverride?: string) => {
      const tpl = getTemplateById(templateId);
      updateActiveResume((prev) => ({
        ...prev,
        templateId: tpl.id,
        customization: {
          ...prev.customization,
          primaryColor: primaryOverride || tpl.defaultPrimary,
          secondaryColor: secondaryOverride || tpl.defaultSecondary,
          fontFamily: tpl.defaultFont,
          headingStyle: tpl.defaultHeadingStyle,
          showPhoto: tpl.supportsPhoto,
        },
      }));
      navigate('editor');
      notify(`Switched to ${tpl.name} template.`, 'success');
    },
    [updateActiveResume, navigate, notify],
  );

  const handleStartBuilding = useCallback(
    (templateId?: string) => {
      if (templateId) {
        applyTemplateAndEdit(templateId);
      } else {
        navigate('editor');
      }
    },
    [applyTemplateAndEdit, navigate],
  );

  const handleExploreTemplates = useCallback(
    (cat: TemplateCategory | 'All' = 'All') => {
      setLibraryCategory(cat);
      navigate('templates');
    },
    [navigate],
  );

  const handleCreateBlank = useCallback(() => {
    const blank = createBlankResume(activeResume.templateId);
    setDrafts((prev) => [blank, ...prev]);
    setActiveId(blank.id);
    notify('Started a new blank resume draft.', 'info');
  }, [activeResume.templateId, notify]);

  const handleLoadSample = useCallback(() => {
    const sample = createSampleResume(activeResume.templateId);
    setDrafts((prev) => [sample, ...prev]);
    setActiveId(sample.id);
    notify('Loaded sample resume draft.', 'success');
  }, [activeResume.templateId, notify]);

  const handleDuplicateDraft = useCallback(
    (id: string) => {
      const source = drafts.find((d) => d.id === id);
      if (!source) return;
      const copy: ResumeData = {
        ...JSON.parse(JSON.stringify(source)),
        id: createId('draft'),
        draftName: `${source.draftName || 'Resume'} (Copy)`,
        updatedAt: new Date().toISOString(),
      };
      setDrafts((prev) => [copy, ...prev]);
      setActiveId(copy.id);
      notify(`Duplicated "${source.draftName}".`, 'success');
    },
    [drafts, notify],
  );

  const handleDeleteDraft = useCallback(
    (id: string) => {
      setDrafts((prev) => {
        if (prev.length <= 1) return prev;
        const remaining = prev.filter((d) => d.id !== id);
        if (id === activeId && remaining[0]) {
          setActiveId(remaining[0].id);
        }
        return remaining;
      });
      notify('Draft deleted.', 'info');
    },
    [activeId, notify],
  );

  const handleResetCurrent = useCallback(() => {
    const sample = createSampleResume(activeResume.templateId);
    updateActiveResume((prev) => ({
      ...sample,
      id: prev.id,
    }));
    notify('Current draft reset to sample data.', 'info');
  }, [activeResume.templateId, updateActiveResume, notify]);

  const handleClearAllInfo = useCallback(() => {
    const blank = createBlankResume(activeResume.templateId);
    updateActiveResume((prev) => ({
      ...blank,
      id: prev.id,
      draftName: prev.draftName || 'Cleared Resume',
    }));
    notify('Cleared all information from this draft.', 'info');
  }, [activeResume.templateId, updateActiveResume, notify]);

  const handleImportResume = useCallback(
    (imported: ResumeData, message: string) => {
      setDrafts((prev) => [imported, ...prev]);
      setActiveId(imported.id);
      navigate('editor');
      notify(message, 'success');
    },
    [navigate, notify],
  );

  return (
    <>
      {view === 'landing' && (
        <LandingPage
          sampleResume={sampleTemplate}
          onStartBuilding={handleStartBuilding}
          onExploreTemplates={handleExploreTemplates}
          onPreviewTemplate={setPreviewTemplate}
          onOpenFaq={() => navigate('faq')}
          onOpenGuides={() => navigate('guides', { guide: null })}
        />
      )}

      {view === 'templates' && (
        <TemplateLibrary
          sampleResume={activeResume.personal.fullName ? activeResume : sampleTemplate}
          activeTemplateId={activeResume.templateId}
          initialCategory={libraryCategory}
          onBackHome={() => navigate('landing')}
          onSelectTemplate={(id) => applyTemplateAndEdit(id)}
          onPreviewTemplate={setPreviewTemplate}
          onOpenEditor={() => navigate('editor')}
        />
      )}

      {view === 'faq' && (
        <FaqPage
          onBackHome={() => navigate('landing')}
          onExploreTemplates={() => handleExploreTemplates('All')}
          onOpenGuides={() => navigate('guides', { guide: null })}
          onStartBuilding={handleStartBuilding}
        />
      )}

      {view === 'guides' && (
        <GuidesPage
          initialGuideId={guideId}
          onBackHome={() => navigate('landing')}
          onExploreTemplates={() => handleExploreTemplates('All')}
          onOpenFaq={() => navigate('faq')}
          onStartBuilding={handleStartBuilding}
        />
      )}

      {view === 'editor' && (
        <ResumeEditor
          drafts={drafts}
          activeResume={activeResume}
          onUpdateResume={updateActiveResume}
          onBackHome={() => navigate('landing')}
          onOpenTemplates={() => handleExploreTemplates('All')}
          onSelectDraft={(id) => {
            setActiveId(id);
            notify('Switched active draft.', 'info');
          }}
          onCreateBlank={handleCreateBlank}
          onLoadSample={handleLoadSample}
          onDuplicateDraft={handleDuplicateDraft}
          onDeleteDraft={handleDeleteDraft}
          onResetCurrent={handleResetCurrent}
          onClearAllInfo={handleClearAllInfo}
          onImportResume={handleImportResume}
          onNotify={notify}
        />
      )}

      <TemplatePreviewModal
        template={previewTemplate}
        sampleResume={activeResume.personal.fullName ? activeResume : sampleTemplate}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={applyTemplateAndEdit}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
