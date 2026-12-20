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

export const IndustryFocusedLayouts: React.FC<TemplateLayoutProps> = ({ resume, layoutVariant }) => {
  const { primaryColor, secondaryColor, fontFamily, fontSize, headingStyle, sectionSpacing, lineSpacing, pageMargin, showPhoto } = resume.customization;
  const font = getFontCss(fontFamily);

  // 16. Editorial Offset (Creative): Asymmetric geometric color block header + bold condensed typography
  if (layoutVariant === 'creative') {
    const rightKeys = ['skills', 'hobbies', 'awards'].filter((k) =>
      hasSectionContent(resume, k as never),
    ) as Array<'skills' | 'hobbies' | 'awards'>;
    const mainKeys = getOrderedVisibleSections(resume, rightKeys);

    return (
      <div style={{ fontFamily: '"DM Sans", sans-serif', color: '#1e293b', minHeight: '1123px' }}>
        <header style={{ display: 'grid', gridTemplateColumns: '1fr 220px', backgroundColor: '#f8fafc', borderBottom: `4px solid ${secondaryColor}` }}>
          <div style={{ padding: `28px ${pageMargin}px 22px` }}>
            <h1 style={{ margin: 0, fontFamily: font, fontSize: '42px', fontWeight: 700, color: primaryColor, letterSpacing: '0.02em', lineHeight: 0.98, textTransform: 'uppercase' }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 2.5}px`, fontWeight: 700, color: secondaryColor, marginTop: '8px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {resume.personal.jobTitle || 'Creative Director'}
            </div>
            <div style={{ marginTop: '10px' }}>
              <ContactLinks resume={resume} color="#334155" fontSize={fontSize - 0.7} />
            </div>
          </div>
          <div style={{ backgroundColor: primaryColor, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '18px' }}>
            {showPhoto && resume.personal.photoUrl ? (
              <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={110} shape="square" borderColor={secondaryColor} />
            ) : (
              <div style={{ width: '92px', height: '92px', border: `2px solid ${secondaryColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontFamily: font, fontSize: '34px', fontWeight: 700 }}>
                {(resume.personal.fullName || 'YN')
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase()}
              </div>
            )}
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1.65fr 1fr', gap: '24px', padding: `24px ${pageMargin}px ${pageMargin}px` }}>
          <main style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
            {mainKeys.map((key) => (
              <section key={key} className="resume-section">
                <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="boxed" fontSize={fontSize} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
              </section>
            ))}
          </main>
          <aside style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
            {rightKeys.map((key) => (
              <section key={key} className="resume-section">
                <SectionHeading title={SECTION_TITLES[key]} primary={secondaryColor} secondary={primaryColor} styleMode="underline" fontSize={fontSize - 0.3} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.4} lineSpacing={lineSpacing} skillMode="bars" compact />
              </section>
            ))}
          </aside>
        </div>
      </div>
    );
  }

  // 17. Blueprint Spec (Engineer): Precision technical drafting frame & numbered grid sections
  if (layoutVariant === 'engineer') {
    const sections = getOrderedVisibleSections(resume, [], ['summary', 'experience', 'projects', 'skills', 'education', 'certifications']);
    return (
      <div style={{ fontFamily: font, color: '#0f172a', padding: '18px' }}>
        <div style={{ border: `1.5px solid ${primaryColor}`, padding: `${pageMargin - 8}px`, minHeight: '1087px' }}>
          <header style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '14px', borderBottom: `2px solid ${primaryColor}`, paddingBottom: '12px', marginBottom: `${sectionSpacing}px` }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: primaryColor, letterSpacing: '-0.02em' }}>
                {resume.personal.fullName || 'Your Name'}
              </h1>
              <div style={{ fontSize: `${fontSize + 2}px`, color: secondaryColor, fontWeight: 600, marginTop: '3px' }}>
                {resume.personal.jobTitle || 'Systems Engineer'}
              </div>
            </div>
            <div style={{ borderLeft: `1px solid ${hexToRgba(primaryColor, 0.25)}`, paddingLeft: '14px', display: 'flex', alignItems: 'center' }}>
              <ContactLinks resume={resume} color="#334155" layout="stack" fontSize={fontSize - 0.8} />
            </div>
          </header>

          <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
            {sections.map((key, idx) => (
              <section key={key} className="resume-section">
                <SectionHeading title={`0${idx + 1}. ${SECTION_TITLES[key]}`} primary={primaryColor} secondary={secondaryColor} styleMode="accent-rule" fontSize={fontSize - 0.2} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
              </section>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 18. Clinical Care (Healthcare): Calm medical layout with prominent credentials band
  if (layoutVariant === 'healthcare') {
    const sections = getOrderedVisibleSections(resume, [], ['summary', 'certifications', 'experience', 'education', 'skills']);
    return (
      <div style={{ fontFamily: font, color: '#1e293b', minHeight: '1123px' }}>
        <div style={{ height: '7px', backgroundColor: primaryColor }} />
        <header style={{ padding: `24px ${pageMargin}px 16px`, backgroundColor: hexToRgba(primaryColor, 0.045), borderBottom: `1px solid ${hexToRgba(primaryColor, 0.2)}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '27px', fontWeight: 700, color: primaryColor }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 2}px`, fontWeight: 600, color: '#0f766e', marginTop: '2px' }}>
              {resume.personal.jobTitle || 'Clinical Specialist'}
            </div>
            <div style={{ marginTop: '8px' }}>
              <ContactLinks resume={resume} color="#334155" fontSize={fontSize - 0.7} />
            </div>
          </div>
          {showPhoto && resume.personal.photoUrl && (
            <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={76} shape="circle" borderColor={primaryColor} />
          )}
        </header>
        <div style={{ padding: `20px ${pageMargin}px ${pageMargin}px`, display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="underline" fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 19. Revenue Impact (Sales): Bold condensed name band + highlighted achievements strip
  if (layoutVariant === 'sales') {
    const sections = getOrderedVisibleSections(resume, ['achievements']);
    return (
      <div style={{ fontFamily: '"DM Sans", sans-serif', color: '#1e293b' }}>
        <header style={{ backgroundColor: primaryColor, color: '#ffffff', padding: `24px ${pageMargin}px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: 0, fontFamily: font, fontSize: '36px', fontWeight: 700, letterSpacing: '0.02em', color: '#ffffff', textTransform: 'uppercase' }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 2.5}px`, color: '#c7d2fe', marginTop: '3px', fontWeight: 500 }}>
              {resume.personal.jobTitle || 'Enterprise Account Executive'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <ContactLinks resume={resume} color="#f1f5f9" layout="stack" fontSize={fontSize - 0.8} />
          </div>
        </header>

        {hasSectionContent(resume, 'achievements') && (
          <div style={{ backgroundColor: hexToRgba(secondaryColor, 0.08), padding: `12px ${pageMargin}px`, borderBottom: `2px solid ${secondaryColor}` }}>
            <div style={{ fontSize: `${fontSize - 0.8}px`, fontWeight: 700, color: primaryColor, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: '6px' }}>
              Career Highlights & Quota Impact
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
              {resume.achievements.map((a) => (
                <div key={a.id} style={{ fontSize: `${fontSize - 0.4}px` }}>
                  <div style={{ fontWeight: 700, color: primaryColor }}>{a.title}</div>
                  <div style={{ color: '#475569' }}>{a.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ padding: `20px ${pageMargin}px ${pageMargin}px`, display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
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

  // 20. Global Dossier (International): Europass-inspired photo + personal metadata table header
  const sections = getOrderedVisibleSections(resume);
  return (
    <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
      <header style={{ display: 'grid', gridTemplateColumns: showPhoto && resume.personal.photoUrl ? '104px 1fr' : '1fr', gap: '20px', alignItems: 'center', borderBottom: `2px solid ${primaryColor}`, paddingBottom: '16px', marginBottom: `${sectionSpacing}px` }}>
        {showPhoto && resume.personal.photoUrl && (
          <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={98} shape="rounded" borderColor={hexToRgba(primaryColor, 0.3)} />
        )}
        <div>
          <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: primaryColor }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          <div style={{ fontSize: `${fontSize + 2}px`, fontWeight: 600, color: secondaryColor, marginTop: '2px', marginBottom: '8px' }}>
            {resume.personal.jobTitle || 'International Specialist'}
          </div>
          <ContactLinks resume={resume} color="#334155" fontSize={fontSize - 0.7} />
          {(resume.personal.nationality || resume.personal.dateOfBirth) && (
            <div style={{ marginTop: '6px', fontSize: `${fontSize - 0.9}px`, color: '#64748b' }}>
              {[
                resume.personal.nationality ? `Nationality: ${resume.personal.nationality}` : '',
                resume.personal.dateOfBirth ? `DOB: ${resume.personal.dateOfBirth}` : '',
              ]
                .filter(Boolean)
                .join('  ·  ')}
            </div>
          )}
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
        {sections.map((key) => (
          <section key={key} className="resume-section" style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '16px' }}>
            <div style={{ fontSize: `${fontSize - 0.4}px`, fontWeight: 700, color: primaryColor, textAlign: 'right', paddingRight: '12px', borderRight: `2px solid ${hexToRgba(secondaryColor, 0.4)}`, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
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
};
