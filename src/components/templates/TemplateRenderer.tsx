import React, { useEffect, useRef, useState } from 'react';
import { getTemplateById } from '../../data/templates';
import type { ResumeData } from '../../types/resume';
import { CareerStageLayouts } from './layouts/CareerStageLayouts';
import { ExecutiveLayouts } from './layouts/ExecutiveLayouts';
import { IndustryFocusedLayouts } from './layouts/IndustryFocusedLayouts';
import { MinimalEditorialLayouts } from './layouts/MinimalEditorialLayouts';
import { ModernSidebarLayouts } from './layouts/ModernSidebarLayouts';

interface TemplateRendererProps {
  resume: ResumeData;
  templateIdOverride?: string;
  showPageGuides?: boolean;
  paperRef?: React.RefObject<HTMLDivElement | null>;
}

const A4_PAGE_HEIGHT = 1123;

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({
  resume,
  templateIdOverride,
  showPageGuides = false,
  paperRef,
}) => {
  const internalRef = useRef<HTMLDivElement | null>(null);
  const targetRef = paperRef ?? internalRef;
  const [pageCount, setPageCount] = useState(1);

  const tpl = getTemplateById(templateIdOverride || resume.templateId);

  useEffect(() => {
    if (!showPageGuides || !targetRef.current) return;
    const node = targetRef.current;
    const update = () => {
      const h = node.scrollHeight;
      setPageCount(Math.max(1, Math.ceil((h - 6) / A4_PAGE_HEIGHT)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);
    return () => ro.disconnect();
  }, [showPageGuides, resume, templateIdOverride, targetRef]);

  const renderFamily = () => {
    switch (tpl.family) {
      case 'executive':
        return <ExecutiveLayouts resume={resume} layoutVariant={tpl.layoutVariant} />;
      case 'sidebar':
        return <ModernSidebarLayouts resume={resume} layoutVariant={tpl.layoutVariant} />;
      case 'editorial':
        return <MinimalEditorialLayouts resume={resume} layoutVariant={tpl.layoutVariant} />;
      case 'industry':
        return <IndustryFocusedLayouts resume={resume} layoutVariant={tpl.layoutVariant} />;
      case 'career':
      default:
        return <CareerStageLayouts resume={resume} layoutVariant={tpl.layoutVariant} />;
    }
  };

  return (
    <div
      ref={targetRef}
      className="resume-paper"
      data-template-id={tpl.id}
      style={{
        backgroundColor: '#ffffff',
        width: '794px',
        minHeight: '1123px',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      {renderFamily()}

      {showPageGuides &&
        pageCount > 1 &&
        Array.from({ length: pageCount - 1 }).map((_, idx) => (
          <div
            key={idx}
            className="print-page-break-guide pointer-events-none"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${(idx + 1) * A4_PAGE_HEIGHT}px`,
              borderTop: '1.5px dashed #6366f1',
              zIndex: 20,
            }}
          >
            <span
              style={{
                position: 'absolute',
                right: '10px',
                top: '-10px',
                backgroundColor: '#4f46e5',
                color: '#ffffff',
                fontSize: '10px',
                fontWeight: 600,
                padding: '1px 7px',
                borderRadius: '3px',
                fontFamily: '"Plus Jakarta Sans", sans-serif',
              }}
            >
              Page {idx + 2}
            </span>
          </div>
        ))}
    </div>
  );
};
