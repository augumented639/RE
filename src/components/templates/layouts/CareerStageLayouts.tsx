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

export const CareerStageLayouts: React.FC<TemplateLayoutProps> = ({ resume, layoutVariant }) => {
  const { primaryColor, secondaryColor, fontFamily, fontSize, headingStyle, sectionSpacing, lineSpacing, pageMargin, showPhoto } = resume.customization;
  const font = getFontCss(fontFamily);

  // 21. ATS Precision: Pure linear single-column parsing-safe format
  if (layoutVariant === 'ats') {
    const sections = getOrderedVisibleSections(resume);
    return (
      <div style={{ fontFamily: font, color: '#111827', padding: `${pageMargin}px` }}>
        <header style={{ textAlign: 'center', marginBottom: `${sectionSpacing + 2}px`, borderBottom: '1px solid #cbd5e1', paddingBottom: '12px' }}>
          <h1 style={{ margin: 0, fontSize: '26px', fontWeight: 700, color: primaryColor }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          {resume.personal.jobTitle && (
            <div style={{ fontSize: `${fontSize + 1.5}px`, color: '#374151', marginTop: '2px', fontWeight: 500 }}>
              {resume.personal.jobTitle}
            </div>
          )}
          <div style={{ marginTop: '6px', display: 'flex', justifyContent: 'center' }}>
            <ContactLinks resume={resume} color="#374151" separator=" | " fontSize={fontSize - 0.6} />
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={primaryColor} styleMode="underline" fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} skillMode="grouped" />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 22. Campus Launch (Fresher): Education, Internships & Projects front and center
  if (layoutVariant === 'fresher') {
    const sections = getOrderedVisibleSections(resume, [], ['summary', 'education', 'projects', 'internships', 'skills', 'certifications', 'achievements', 'experience']);
    return (
      <div style={{ fontFamily: font, color: '#1e293b', minHeight: '1123px' }}>
        <header style={{ backgroundColor: hexToRgba(primaryColor, 0.08), borderBottom: `3px solid ${primaryColor}`, padding: `24px ${pageMargin}px 18px`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '29px', fontWeight: 800, color: primaryColor }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 2}px`, fontWeight: 600, color: secondaryColor, marginTop: '3px' }}>
              {resume.personal.jobTitle || 'Graduate Applicant'}
            </div>
            <div style={{ marginTop: '8px' }}>
              <ContactLinks resume={resume} color="#334155" fontSize={fontSize - 0.7} />
            </div>
          </div>
          {showPhoto && resume.personal.photoUrl && (
            <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={74} shape="circle" borderColor={primaryColor} />
          )}
        </header>

        <div style={{ padding: `20px ${pageMargin}px ${pageMargin}px`, display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="boxed" fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} skillMode="tags" />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 23. Scholar Grid (Student): Academic cards layout with degree & projects grid
  if (layoutVariant === 'student') {
    const topCards = ['education', 'skills'].filter((k) => hasSectionContent(resume, k as never)) as Array<'education' | 'skills'>;
    const restKeys = getOrderedVisibleSections(resume, topCards, ['summary', 'projects', 'internships', 'achievements', 'experience']);

    return (
      <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: `2px solid ${secondaryColor}`, paddingBottom: '12px', marginBottom: `${sectionSpacing}px` }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: primaryColor }}>
              {resume.personal.fullName || 'Your Name'}
            </h1>
            <div style={{ fontSize: `${fontSize + 1.5}px`, color: secondaryColor, fontWeight: 600 }}>
              {resume.personal.jobTitle || 'University Student'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <ContactLinks resume={resume} color="#475569" layout="stack" fontSize={fontSize - 0.8} />
          </div>
        </header>

        {topCards.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: topCards.length > 1 ? '1.25fr 1fr' : '1fr', gap: '14px', marginBottom: `${sectionSpacing}px` }}>
            {topCards.map((key) => (
              <div key={key} style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '12px 14px' }}>
                <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="clean" fontSize={fontSize - 0.3} />
                <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize - 0.4} lineSpacing={1.4} skillMode="tags" compact />
              </div>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
          {restKeys.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="clean" fontSize={fontSize} />
              <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 24. Career Timeline (Experienced): Vertical milestone spine with nodes on experience/internships
  if (layoutVariant === 'experienced') {
    const sections = getOrderedVisibleSections(resume);
    return (
      <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1.5px solid #cbd5e1`, paddingBottom: '14px', marginBottom: `${sectionSpacing + 2}px` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {showPhoto && resume.personal.photoUrl && (
              <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={70} shape="circle" borderColor={secondaryColor} />
            )}
            <div>
              <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 800, color: primaryColor }}>
                {resume.personal.fullName || 'Your Name'}
              </h1>
              <div style={{ fontSize: `${fontSize + 2}px`, color: secondaryColor, fontWeight: 600 }}>
                {resume.personal.jobTitle || 'Senior Professional'}
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'right', maxWidth: '280px' }}>
            <ContactLinks resume={resume} color="#475569" layout="stack" fontSize={fontSize - 0.8} />
          </div>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing + 2}px` }}>
          {sections.map((key) => (
            <section key={key} className="resume-section">
              <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode={headingStyle} fontSize={fontSize} />
              <SectionBody
                resume={resume}
                sectionKey={key}
                primary={primaryColor}
                secondary={secondaryColor}
                fontSize={fontSize}
                lineSpacing={lineSpacing}
                timelineDots={key === 'experience' || key === 'internships'}
              />
            </section>
          ))}
        </div>
      </div>
    );
  }

  // 25. Bharat Standard (Indian Job Resume): Top-right photo box, tabular education table, personal details & declaration
  const otherSections = getOrderedVisibleSections(resume, ['education']);
  return (
    <div style={{ fontFamily: font, color: '#1e293b', padding: `${pageMargin}px` }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: `2.5px solid ${primaryColor}`, paddingBottom: '12px', marginBottom: `${sectionSpacing}px`, gap: '16px' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: '27px', fontWeight: 800, color: primaryColor, textTransform: 'uppercase', letterSpacing: '0.02em' }}>
            {resume.personal.fullName || 'Your Name'}
          </h1>
          <div style={{ fontSize: `${fontSize + 1.8}px`, fontWeight: 600, color: secondaryColor, marginTop: '2px' }}>
            {resume.personal.jobTitle || 'Professional Role'}
          </div>
          <div style={{ marginTop: '8px' }}>
            <ContactLinks resume={resume} color="#334155" layout="row" separator=" | " fontSize={fontSize - 0.7} />
          </div>
        </div>
        {showPhoto && resume.personal.photoUrl && (
          <ProfileAvatar url={resume.personal.photoUrl} name={resume.personal.fullName} size={80} shape="square" borderColor={primaryColor} />
        )}
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: `${sectionSpacing}px` }}>
        {otherSections.slice(0, 2).map((key) => (
          <section key={key} className="resume-section">
            <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="boxed" fontSize={fontSize} />
            <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
          </section>
        ))}

        {hasSectionContent(resume, 'education') && (
          <section className="resume-section">
            <SectionHeading title="Academic Qualifications" primary={primaryColor} secondary={secondaryColor} styleMode="boxed" fontSize={fontSize} />
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: `${fontSize - 0.4}px`, color: '#1e293b' }}>
              <thead>
                <tr style={{ backgroundColor: hexToRgba(primaryColor, 0.06) }}>
                  <th style={{ border: '1px solid #cbd5e1', padding: '5px 8px', textAlign: 'left', fontWeight: 700 }}>Degree / Course</th>
                  <th style={{ border: '1px solid #cbd5e1', padding: '5px 8px', textAlign: 'left', fontWeight: 700 }}>Institution / University</th>
                  <th style={{ border: '1px solid #cbd5e1', padding: '5px 8px', textAlign: 'center', fontWeight: 700 }}>Year</th>
                  <th style={{ border: '1px solid #cbd5e1', padding: '5px 8px', textAlign: 'center', fontWeight: 700 }}>Score / CGPA</th>
                </tr>
              </thead>
              <tbody>
                {resume.education.map((edu) => (
                  <tr key={edu.id}>
                    <td style={{ border: '1px solid #cbd5e1', padding: '5px 8px', fontWeight: 600 }}>
                      {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(' – ')}
                    </td>
                    <td style={{ border: '1px solid #cbd5e1', padding: '5px 8px' }}>{edu.institution}</td>
                    <td style={{ border: '1px solid #cbd5e1', padding: '5px 8px', textAlign: 'center', whiteSpace: 'nowrap' }}>
                      {[edu.startDate, edu.endDate].filter(Boolean).join('–')}
                    </td>
                    <td style={{ border: '1px solid #cbd5e1', padding: '5px 8px', textAlign: 'center', fontWeight: 600, color: primaryColor }}>
                      {edu.grade || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {otherSections.slice(2).map((key) => (
          <section key={key} className="resume-section">
            <SectionHeading title={SECTION_TITLES[key]} primary={primaryColor} secondary={secondaryColor} styleMode="boxed" fontSize={fontSize} />
            <SectionBody resume={resume} sectionKey={key} primary={primaryColor} secondary={secondaryColor} fontSize={fontSize} lineSpacing={lineSpacing} />
          </section>
        ))}

        {(resume.personal.dateOfBirth || resume.personal.nationality || resume.personal.languagesKnown) && (
          <section className="resume-section">
            <SectionHeading title="Personal Details" primary={primaryColor} secondary={secondaryColor} styleMode="boxed" fontSize={fontSize} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 16px', fontSize: `${fontSize - 0.3}px`, color: '#334155' }}>
              {resume.personal.dateOfBirth && (
                <div><strong>Date of Birth:</strong> {resume.personal.dateOfBirth}</div>
              )}
              {resume.personal.nationality && (
                <div><strong>Nationality:</strong> {resume.personal.nationality}</div>
              )}
              {resume.personal.languagesKnown && (
                <div style={{ gridColumn: '1 / -1' }}><strong>Languages Known:</strong> {resume.personal.languagesKnown}</div>
              )}
            </div>
          </section>
        )}

        <section className="resume-section" style={{ marginTop: '4px', paddingTop: '8px', borderTop: '1px solid #e2e8f0', fontSize: `${fontSize - 0.5}px`, color: '#475569' }}>
          <div style={{ fontWeight: 700, color: primaryColor, marginBottom: '2px' }}>Declaration</div>
          <p style={{ margin: 0, lineHeight: 1.45 }}>
            I hereby declare that the information furnished above is true and accurate to the best of my knowledge and belief.
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontWeight: 600, color: '#1e293b' }}>
            <span>Place: {resume.personal.location || '___________'}</span>
            <span>{resume.personal.fullName || 'Signature'}</span>
          </div>
        </section>
      </div>
    </div>
  );
};
