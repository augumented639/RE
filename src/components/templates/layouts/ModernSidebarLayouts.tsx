import React from 'react';
import {
  ContactLinks,
  getFontCss,
  getOrderedVisibleSections,
  hasSectionContent,
  hexToRgba,
  ProfileAvatar,
  SECTION_TITLES,
  SectionBody,
  SectionHeading,
  type TemplateLayoutProps,
} from '../sectionBlocks';

export const ModernSidebarLayouts: React.FC<TemplateLayoutProps> = ({ resume, layoutVariant }) => {
  const { primaryColor, secondaryColor, fontFamily, fontSize, headingStyle, sectionSpacing, lineSpacing, pageMargin, showPhoto } = resume.customization;
  const font = getFontCss(fontFamily);

  // 6. Modern Horizon: Full-height dark left sidebar
  if (layoutVariant === 'modern') {
    const sideKeys = ['skills', 'certifications', 'awards', 'hobbies'].filter((k) =>
      hasSectionContent(resume, k as never),
    ) as Array<'skills' | 'certifications' | 'awards' | 'hobbies'>;
    const mainKeys = getOrderedVisibleSections(resume, sideKeys);

    return (
      <div style={{ fontFamily: font, display: 'grid', gridTemplateColumns: '248px 1fr', minHeight: '1123px' }}>
        <aside style={{ backgroundColor: primaryColor, color: '#f8fafc', padding: `${pageMargin}px 22px`, display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ textAlign: 'left' }}>
            {showPhoto && resume.personal.photoUrl && (
              <div style={{ marginBottom: '12px' }}>
                <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={86} shape="circle" borderColor="rgba(255,255,255,0.4)" />
              </div>
            )}
            <h1 style={{ margin: 0, fontSize: '23px', fontWeight: 800, color: '#ffffff', lineHeight: 1.15 }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 0.8}px`, color: '#c7d2fe', marginTop: '4px', fontWeight: 500 }}>
              {resume.personal.jobTitle || 'Professional Title'}
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.18)', paddingTop: '12px' }}>
            <div style={{ fontSize: `${fontSize - 0.6}px`, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#cbd5e1', marginBottom: '7px' }}>
              Contact
            </div>
            <ContactLinks resume={resume} color="#e2e8f0" layout="stack" fontSize={fontSize - 0.8} />
          </div>

          {sideKeys.map((key) => (
            <section key={key} className="resume-section" style={{ borderTop: '1px solid rgba(255,255,255,0.16)', paddingTop: '12px' }}>
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="clean" inverted fontSize={fontSize - 0.5} />
              <SectionBody
                resume={resume}
                sectionKey={key}
                primary={primaryColor}
                secondary={secondaryColor}
                fontSize={fontSize - 0.5}
                lineSpacing={lineSpacing}
                inverted
                skillMode="bars"
                compact
              />
            </section>
          ))}
        </aside>

        <main style={{ padding: `${pageMargin}px 28px`, display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {mainKeys.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode={headingStyle} fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
            </section>
          ))}
        </main>
      </div>
    );
  }

  // 7. Balanced Split (Two-Column): Top-spanning header + light tinted right column
  if (layoutVariant === 'two-column') {
    const rightKeys = ['education', 'skills', 'certifications', 'hobbies', 'references'].filter((k) =>
      hasSectionContent(resume, k as never),
    ) as Array<'education' | 'skills' | 'certifications' | 'hobbies' | 'references'>;
    const leftKeys = getOrderedVisibleSections(resume, rightKeys);

    return (
      <div style={{ fontFamily: font, color: '#1e293b', minHeight: '1123px' }}>
        <header style={{ padding: `${pageMargin * 0.85}px ${pageMargin}px`, borderBottom: `3px solid ${primaryColor}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {showPhoto && resume.personal.photoUrl && (
              <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={68} shape="circle" borderColor={secondaryColor} />
            )}
            <div>
              <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: primaryColor, lineHeight: 1.1 }}>
                {resume.personal.fullName || 'Your Name'}
              </h1>
              <div style={{ fontSize: `${fontSize + 2}px`, fontWeight: 500, color: secondaryColor, marginTop: '3px' }}>
                {resume.personal.jobTitle || 'Professional Title'}
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right', maxWidth: '280px' }}>
            <ContactLinks resume={resume} color="#475569" layout="stack" fontSize={fontSize - 0.8} />
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1.75fr 1fr', minHeight: '970px' }}>
          <div style={{ padding: `${sectionSpacing + 8}px 24px ${pageMargin}px ${pageMargin}px`, display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
            {leftKeys.map((key) => (
              <section key={key} className="resume-section">
                <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode={headingStyle} fontSize={fontSize} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
              </section>
            ))}
          </div>
          <aside style={{ backgroundColor: hexToRgba(primaryColor, 0.045), borderLeft: '1px solid #e2e8f0', padding: `${sectionSpacing + 8}px ${pageMargin * 0.78}px ${pageMargin}px 20px`, display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
            {rightKeys.map((key) => (
              <section key={key} className="resume-section">
                <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode={headingStyle} fontSize={fontSize - 0.3} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.4} lineSpacing={lineSpacing} skillMode="tags" compact />
              </section>
            ))}
          </aside>
        </div>
      </div>
    );
  }

  // 8. Developer Stack (Software Developer): Crisp monospace header & right technical stack column
  if (layoutVariant === 'developer') {
    const rightKeys = ['skills', 'certifications', 'education'].filter((k) =>
      hasSectionContent(resume, k as never),
    ) as Array<'skills' | 'certifications' | 'education'>;
    const mainKeys = getOrderedVisibleSections(resume, rightKeys, ['summary', 'projects', 'experience']);

    return (
      <div style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', color: '#0f172a', padding: `${pageMargin}px` }}>
        <header style={{ borderBottom: `1.5px solid #cbd5e1`, paddingBottom: '12px', marginBottom: `${sectionSpacing}px` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
            <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 800, color: primaryColor, fontFamily: font }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: `${fontSize - 0.5}px`, color: secondaryColor, backgroundColor: hexToRgba(secondaryColor, 0.08), padding: '3px 8px', borderRadius: '3px' }}>
              {resume.personal.jobTitle || 'Software Engineer'}
            </span>
          </div>
          <div style={{ marginTop: '8px', fontFamily: '"JetBrains Mono", monospace' }}>
            <ContactLinks resume={resume} color="#475569" separator=" | " fontSize={fontSize - 1.1} />
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1.85fr 1fr', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
            {mainKeys.map((key) => (
              <section key={key} className="resume-section">
                <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="clean" fontSize={fontSize} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.2} lineSpacing={lineSpacing} />
              </section>
            ))}
          </div>
          <aside style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px`, borderLeft: '1px solid #e2e8f0', paddingLeft: '18px' }}>
            {rightKeys.map((key) => (
              <section key={key} className="resume-section">
                <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="boxed" fontSize={fontSize - 0.6} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.6} lineSpacing={lineSpacing} skillMode="tags" compact />
              </section>
            ))}
          </aside>
        </div>
      </div>
    );
  }

  // 9. Systems Grid (IT Professional): Top tech skills strip + left certification rail
  if (layoutVariant === 'it-pro') {
    const leftKeys = ['certifications', 'education', 'hobbies'].filter((k) =>
      hasSectionContent(resume, k as never),
    ) as Array<'certifications' | 'education' | 'hobbies'>;
    const mainKeys = getOrderedVisibleSections(resume, [...leftKeys, 'skills']);

    return (
      <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
        <header style={{ backgroundColor: primaryColor, color: '#ffffff', padding: '18px 22px', borderRadius: '4px', marginBottom: '12px' }}>
          <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 700, color: '#ffffff' }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          <div style={{ fontSize: `${fontSize + 1.5}px`, color: '#bae6fd', marginTop: '2px' }}>
            {resume.personal.jobTitle || 'IT Infrastructure Lead'}
          </div>
          <div style={{ marginTop: '8px' }}>
            <ContactLinks resume={resume} color="#e0f2fe" separator=" · " fontSize={fontSize - 0.8} />
          </div>
        </header>

        {hasSectionContent(resume, 'skills') && (
          <div style={{ backgroundColor: hexToRgba(secondaryColor, 0.06), border: `1px solid ${hexToRgba(secondaryColor, 0.18)}`, padding: '10px 14px', borderRadius: '4px', marginBottom: `${sectionSpacing}px` }}>
            <div style={{ fontSize: `${fontSize - 1}px`, fontWeight: 700, color: primaryColor, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '5px' }}>
              Core Technical Matrix
            </div>
            <SectionBody resume={resume} sectionKey="skills" primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.4} lineSpacing={1.4} skillMode="tags" />
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', gap: '22px' }}>
          <aside style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
            {leftKeys.map((key) => (
              <section key={key} className="resume-section">
                <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="boxed" fontSize={fontSize - 0.5} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.6} lineSpacing={lineSpacing} compact />
              </section>
            ))}
          </aside>
          <main style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
            {mainKeys.map((key) => (
              <section key={key} className="resume-section">
                <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode={headingStyle} fontSize={fontSize} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
              </section>
            ))}
          </main>
        </div>
      </div>
    );
  }

  // 10. Campaign Studio (Marketing): Bold gradient header strip + right visual skills sidebar
  const sideKeys = ['skills', 'awards', 'education'].filter((k) =>
    hasSectionContent(resume, k as never),
  ) as Array<'skills' | 'awards' | 'education'>;
  const mainKeys = getOrderedVisibleSections(resume, sideKeys);

  return (
    <div style={{ fontFamily: font, color: '#1e293b', minHeight: '1123px' }}>
      <div style={{ height: '10px', background: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})` }} />
      <header style={{ padding: `24px ${pageMargin}px 16px`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: '33px', fontWeight: 700, color: primaryColor, letterSpacing: '-0.02em', lineHeight: 1.08 }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          <div style={{ fontSize: `${fontSize + 2.5}px`, fontWeight: 600, color: secondaryColor, marginTop: '4px' }}>
            {resume.personal.jobTitle || 'Marketing Strategist'}
          </div>
          <div style={{ marginTop: '9px' }}>
            <ContactLinks resume={resume} color="#475569" fontSize={fontSize - 0.7} />
          </div>
        </div>
        {showPhoto && resume.personal.photoUrl && (
          <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={82} shape="circle" borderColor={hexToRgba(secondaryColor, 0.35)} />
        )}
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: '26px', padding: `20px ${pageMargin}px ${pageMargin}px` }}>
        <main style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {mainKeys.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="accent-rule" fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
            </section>
          ))}
        </main>
        <aside style={{ backgroundColor: hexToRgba(secondaryColor, 0.05), borderRadius: '6px', padding: '14px 16px', alignSelf: 'start', display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {sideKeys.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="clean" fontSize={fontSize - 0.3} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.5} lineSpacing={lineSpacing} skillMode="bars" compact />
            </section>
          ))}
        </aside>
      </div>
    </div>
  );
};
