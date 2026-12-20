import React from 'react';
import {
  ContactLinks,
  getFontCss,
  getOrderedVisibleSections,
  hexToRgba,
  ProfileAvatar,
  SECTION_TITLES,
  SectionBody,
  SectionHeading,
  type TemplateLayoutProps,
} from '../sectionBlocks';

export const ExecutiveLayouts: React.FC<TemplateLayoutProps> = ({ resume, layoutVariant }) => {
  const { primaryColor, secondaryColor, fontFamily, fontSize, headingStyle, sectionSpacing, lineSpacing, pageMargin, showPhoto } = resume.customization;
  const font = getFontCss(fontFamily);

  // 1. Corporate Ledger: Clean full-width top rule, crisp corporate left/right header, hairline section rows
  if (layoutVariant === 'corporate') {
    const sections = getOrderedVisibleSections(resume);
    return (
      <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px`, borderTop: `6px solid ${primaryColor}` }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: `1.5px solid ${primaryColor}`, paddingBottom: '12px', marginBottom: `${sectionSpacing + 2}px` }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: primaryColor, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 2.5}px`, fontWeight: 500, color: secondaryColor, marginTop: '3px' }}>
              {resume.personal.jobTitle || 'Professional Title'}
            </div>
          </div>
          <div style={{ textAlign: 'right', maxWidth: '300px' }}>
            <ContactLinks resume={resume} color="#475569" layout="stack" fontSize={fontSize - 0.8} />
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode={headingStyle} fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 2. Executive Masthead: Dark hero masthead with serif contrast + spacious body
  if (layoutVariant === 'executive') {
    const sections = getOrderedVisibleSections(resume);
    return (
      <div style={{ fontFamily: font, color: '#1e293b' }}>
        <header style={{ backgroundColor: primaryColor, color: '#ffffff', padding: `${Math.max(28, pageMargin * 0.8)}px ${pageMargin}px`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: '32px', fontWeight: 700, letterSpacing: '0.01em', lineHeight: 1.12, color: '#ffffff' }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 3}px`, color: '#e2e8f0', marginTop: '5px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              {resume.personal.jobTitle || 'Executive Title'}
            </div>
            <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.22)' }}>
              <ContactLinks resume={resume} color="#f1f5f9" separator=" | " fontSize={fontSize - 0.6} />
            </div>
          </div>
          {showPhoto && resume.personal.photoUrl && (
            <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={86} shape="rounded" borderColor="rgba(255,255,255,0.45)" />
          )}
        </header>
        <div style={{ padding: `${pageMargin * 0.8}px ${pageMargin}px ${pageMargin}px`, display: 'flex', flexDirection: 'column', gap: `${sectionSpacing + 2}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode={headingStyle} fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 3. Balance Sheet (Accountant): Left-label ledger table grid
  if (layoutVariant === 'accountant') {
    const sections = getOrderedVisibleSections(resume);
    return (
      <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
        <header style={{ borderBottom: `2px solid ${primaryColor}`, paddingBottom: '12px', marginBottom: `${sectionSpacing}px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 700, color: primaryColor }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 2}px`, color: secondaryColor, fontWeight: 600, marginTop: '2px' }}>
              {resume.personal.jobTitle || 'Certified Accountant'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <ContactLinks resume={resume} color="#334155" layout="stack" fontSize={fontSize - 0.8} />
          </div>
        </header>
        <div>
          {sections.map((key, idx) => (
            <section
              key={key}
              className="resume-section"
              style={{
                display: 'grid',
                gridTemplateColumns: '148px 1fr',
                gap: '18px',
                paddingTop: idx === 0 ? '2px' : `${sectionSpacing * 0.7}px`,
                paddingBottom: `${sectionSpacing * 0.7}px`,
                borderBottom: idx < sections.length - 1 ? '1px solid #e2e8f0' : 'none',
              }}
            >
              <div style={{ fontSize: `${fontSize - 0.3}px`, fontWeight: 700, color: primaryColor, textTransform: 'uppercase', letterSpacing: '0.07em', paddingTop: '2px' }}>
                {SECTION_TITLES[key]}
              </div>
              <div>
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 4. Business Brief: Framed identity card + summary strip + 2-col education/skills band
  if (layoutVariant === 'business') {
    const sections = getOrderedVisibleSections(resume, ['summary']);
    return (
      <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
        <header style={{ backgroundColor: hexToRgba(primaryColor, 0.05), border: `1px solid ${hexToRgba(primaryColor, 0.18)}`, borderRadius: '6px', padding: '18px 20px', marginBottom: `${sectionSpacing}px` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '27px', fontWeight: 800, color: primaryColor, letterSpacing: '-0.02em' }}>
                {resume.personal.fullName || 'Your Name'}
              </h1>
              <div style={{ fontSize: `${fontSize + 2}px`, fontWeight: 600, color: secondaryColor, marginTop: '2px' }}>
                {resume.personal.jobTitle || 'Business Leader'}
              </div>
              <div style={{ marginTop: '8px' }}>
                <ContactLinks resume={resume} color="#475569" fontSize={fontSize - 0.7} />
              </div>
            </div>
            {showPhoto && resume.personal.photoUrl && (
              <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={74} shape="rounded" borderColor={hexToRgba(primaryColor, 0.3)} />
            )}
          </div>
          {resume.customization.visibleSections.summary && resume.summary && (
            <p style={{ margin: '12px 0 0 0', paddingTop: '10px', borderTop: `1px solid ${hexToRgba(primaryColor, 0.15)}`, fontSize: `${fontSize}px`, lineHeight: lineSpacing, color: '#334155' }}>
              {resume.summary}
            </p>
          )}
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode={headingStyle} fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 5. Pure Black & White: Crisp monochrome classic double-rule styling
  const sections = getOrderedVisibleSections(resume);
  return (
    <div style={{ fontFamily: font, color: '#111111', padding: `${pageMargin}px` }}>
      <header style={{ textAlign: 'center', borderTop: '2.5px solid #111111', borderBottom: '1px solid #111111', padding: '14px 0', marginBottom: `${sectionSpacing + 4}px` }}>
        <h1 style={{ margin: 0, fontSize: '29px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#111111' }}>
          {resume.personal.fullName || 'Your Name'}
        </h1>
        <div style={{ fontSize: `${fontSize + 1.5}px`, color: '#333333', marginTop: '4px', letterSpacing: '0.03em' }}>
          {resume.personal.jobTitle || 'Professional Title'}
        </div>
        <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'center' }}>
          <ContactLinks resume={resume} color="#222222" separator="  |  " fontSize={fontSize - 0.7} />
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
        {sections.map((key) => (
          <section key={key} className="resume-section">
            <SectionHeading title={SECTION_TITLES[key]} primary="#111111" secondary="#111111" styleMode="uppercase" fontSize={fontSize} />
            <SectionBody resume={resume} sectionKey={key} primary="#111111" secondary="#333333" fontSize={fontSize} lineSpacing={lineSpacing} />
          </section>
        ))}
      </div>
    </div>
  );
};
