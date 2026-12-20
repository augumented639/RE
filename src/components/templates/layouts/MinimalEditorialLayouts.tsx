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

export const MinimalEditorialLayouts: React.FC<TemplateLayoutProps> = ({ resume, layoutVariant }) => {
  const { primaryColor, secondaryColor, fontFamily, fontSize, headingStyle, sectionSpacing, lineSpacing, pageMargin, showPhoto } = resume.customization;
  const font = getFontCss(fontFamily);

  // 11. Quiet Minimal: Swiss whitespace, hairline top rule, asymmetric header
  if (layoutVariant === 'minimalist') {
    const sections = getOrderedVisibleSections(resume);
    return (
      <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin + 8}px ${pageMargin + 6}px` }}>
        <header style={{ marginBottom: `${sectionSpacing + 10}px` }}>
          <h1 style={{ margin: 0, fontSize: '34px', fontWeight: 400, letterSpacing: '-0.03em', color: primaryColor, lineHeight: 1.05 }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          <div style={{ fontSize: `${fontSize + 2}px`, color: '#64748b', marginTop: '5px', fontWeight: 400 }}>
            {resume.personal.jobTitle || 'Professional Title'}
          </div>
          <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid #e2e8f0' }}>
            <ContactLinks resume={resume} color="#475569" separator="  /  " fontSize={fontSize - 0.8} />
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing + 4}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <div style={{ fontSize: `${fontSize - 0.9}px`, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#64748b', fontWeight: 600, marginBottom: '7px' }}>
                {SECTION_TITLES[key]}
              </div>
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} skillMode="inline" />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 12. Signature Pro (Professional): Clean identity header + subtle tinted contact bar
  if (layoutVariant === 'professional') {
    const sections = getOrderedVisibleSections(resume);
    return (
      <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
        <header style={{ marginBottom: `${sectionSpacing + 4}px` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '18px', marginBottom: '12px' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '30px', fontWeight: 800, color: primaryColor, letterSpacing: '-0.02em' }}>
                {resume.personal.fullName || 'Your Name'}
              </h1>
              <div style={{ fontSize: `${fontSize + 2.5}px`, color: secondaryColor, fontWeight: 600, marginTop: '2px' }}>
                {resume.personal.jobTitle || 'Professional Title'}
              </div>
            </div>
            {showPhoto && resume.personal.photoUrl && (
              <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={74} shape="circle" borderColor={hexToRgba(primaryColor, 0.25)} />
            )}
          </div>
          <div style={{ backgroundColor: hexToRgba(primaryColor, 0.055), borderRadius: '4px', padding: '7px 12px', borderTop: `2px solid ${primaryColor}` }}>
            <ContactLinks resume={resume} color="#334155" separator=" · " fontSize={fontSize - 0.7} />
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

  // 13. Garamond Editorial (Elegant): Centered luxury serif masthead with diamond ornament
  if (layoutVariant === 'elegant') {
    const sections = getOrderedVisibleSections(resume);
    return (
      <div style={{ fontFamily: font, color: '#292524', padding: `${pageMargin + 6}px`, border: `1px solid ${hexToRgba(primaryColor, 0.22)}`, margin: '14px', minHeight: '1095px' }}>
        <header style={{ textAlign: 'center', paddingBottom: '16px', marginBottom: `${sectionSpacing + 4}px` }}>
          {showPhoto && resume.personal.photoUrl && (
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
              <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={72} shape="circle" borderColor={hexToRgba(primaryColor, 0.3)} />
            </div>
          )}
          <h1 style={{ margin: 0, fontSize: '36px', fontWeight: 600, color: primaryColor, letterSpacing: '0.04em', lineHeight: 1.08 }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          <div style={{ fontSize: `${fontSize + 2.5}px`, fontStyle: 'italic', color: secondaryColor, marginTop: '4px' }}>
            {resume.personal.jobTitle || 'Editorial Specialist'}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', margin: '10px 0 8px' }}>
            <span style={{ width: '60px', height: '1px', backgroundColor: hexToRgba(primaryColor, 0.35) }} />
            <span style={{ color: secondaryColor, fontSize: '9px' }}>◆</span>
            <span style={{ width: '60px', height: '1px', backgroundColor: hexToRgba(primaryColor, 0.35) }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <ContactLinks resume={resume} color="#57534e" separator=" · " fontSize={fontSize - 0.5} />
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing + 2}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="accent-rule" fontSize={fontSize} centered />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize + 0.4} lineSpacing={lineSpacing} skillMode="inline" />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 14. Academic Folio (Academic CV): Education & Publications elevated first
  if (layoutVariant === 'academic') {
    const sections = getOrderedVisibleSections(resume, [], ['summary', 'education', 'publications', 'experience', 'awards', 'projects', 'certifications']);
    return (
      <div style={{ fontFamily: font, color: '#1f2937', padding: `${pageMargin}px` }}>
        <header style={{ textAlign: 'center', borderBottom: `2px solid ${primaryColor}`, paddingBottom: '12px', marginBottom: `${sectionSpacing + 2}px` }}>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 700, color: primaryColor }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          <div style={{ fontSize: `${fontSize + 1.5}px`, color: '#4b5563', marginTop: '3px' }}>
            {resume.personal.jobTitle || 'Curriculum Vitae'}
          </div>
          <div style={{ marginTop: '7px', display: 'flex', justifyContent: 'center' }}>
            <ContactLinks resume={resume} color="#374151" separator=" · " fontSize={fontSize - 0.6} />
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={primaryColor} styleMode="underline" fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 15. Educator Classic (Teacher): Warm framed header + certifications callout band
  const sections = getOrderedVisibleSections(resume, ['certifications']);
  return (
    <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '18px', borderBottom: `2px solid ${hexToRgba(primaryColor, 0.35)}`, paddingBottom: '14px', marginBottom: `${sectionSpacing}px` }}>
        {showPhoto && resume.personal.photoUrl && (
          <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={78} shape="rounded" borderColor={primaryColor} />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 700, color: primaryColor }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          <div style={{ fontSize: `${fontSize + 2}px`, fontStyle: 'italic', color: secondaryColor, marginTop: '2px' }}>
            {resume.personal.jobTitle || 'Educator & Mentor'}
          </div>
          <div style={{ marginTop: '7px' }}>
            <ContactLinks resume={resume} color="#475569" separator=" · " fontSize={fontSize - 0.7} />
          </div>
        </div>
      </header>

      {hasSectionContent(resume, 'certifications') && (
        <div style={{ backgroundColor: hexToRgba(primaryColor, 0.055), borderRadius: '6px', padding: '10px 14px', marginBottom: `${sectionSpacing}px` }}>
          <div style={{ fontSize: `${fontSize - 0.5}px`, fontWeight: 700, color: primaryColor, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '4px' }}>
            Teaching Credentials & Licenses
          </div>
          <SectionBody resume={resume} sectionKey="certifications" primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.3} lineSpacing={1.4} compact />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
        {sections.map((key) => (
          <section key={key} className="resume-section">
            <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="clean" fontSize={fontSize} />
            <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
          </section>
        ))}
      </div>
    </div>
  );
};
