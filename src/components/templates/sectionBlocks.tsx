import React from 'react';
import type {
  FontFamilyKey,
  HeadingStyle,
  ResumeData,
  SectionKey,
  SkillItem,
} from '../../types/resume';
import { normalizeUrl, splitBulletLines } from '../../utils/resumeLogic';

export function getFontCss(key: FontFamilyKey): string {
  switch (key) {
    case 'Playfair Display':
      return '"Playfair Display", Georgia, serif';
    case 'Cormorant Garamond':
      return '"Cormorant Garamond", Georgia, serif';
    case 'Source Serif 4':
      return '"Source Serif 4", Georgia, serif';
    case 'Lora':
      return '"Lora", Georgia, serif';
    case 'Oswald':
      return '"Oswald", "Plus Jakarta Sans", sans-serif';
    case 'JetBrains Mono':
      return '"JetBrains Mono", ui-monospace, monospace';
    case 'Manrope':
      return '"Manrope", sans-serif';
    case 'Outfit':
      return '"Outfit", sans-serif';
    case 'DM Sans':
      return '"DM Sans", sans-serif';
    default:
      return '"Plus Jakarta Sans", sans-serif';
  }
}

export function hexToRgba(hex: string, alpha: number): string {
  const cleaned = hex.replace('#', '');
  const valid = cleaned.length === 6 ? cleaned : '1e1b4b';
  const r = parseInt(valid.slice(0, 2), 16);
  const g = parseInt(valid.slice(2, 4), 16);
  const b = parseInt(valid.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function hasSectionContent(resume: ResumeData, key: SectionKey): boolean {
  if (!resume.customization.visibleSections[key]) return false;
  switch (key) {
    case 'summary':
      return resume.summary.trim().length > 0;
    case 'experience':
      return resume.experience.length > 0;
    case 'education':
      return resume.education.length > 0;
    case 'skills':
      return resume.skills.length > 0;
    case 'projects':
      return resume.projects.length > 0;
    case 'certifications':
      return resume.certifications.length > 0;
    case 'achievements':
      return resume.achievements.length > 0;
    case 'internships':
      return resume.internships.length > 0;
    case 'awards':
      return resume.awards.length > 0;
    case 'volunteer':
      return resume.volunteer.length > 0;
    case 'hobbies':
      return resume.hobbies.filter((h) => h.trim()).length > 0;
    case 'references':
      return resume.references.length > 0;
    case 'publications':
      return resume.publications.length > 0;
    case 'custom':
      return resume.customSections.some((cs) => cs.heading.trim() || cs.items.length > 0);
    default:
      return false;
  }
}

export function getOrderedVisibleSections(
  resume: ResumeData,
  exclude: SectionKey[] = [],
  priority: SectionKey[] = [],
): SectionKey[] {
  const baseOrder = resume.customization.sectionOrder;
  const prioritized = [
    ...priority.filter((k) => baseOrder.includes(k)),
    ...baseOrder.filter((k) => !priority.includes(k)),
  ];
  return prioritized.filter((key) => !exclude.includes(key) && hasSectionContent(resume, key));
}

export const SECTION_TITLES: Record<SectionKey, string> = {
  summary: 'Professional Summary',
  experience: 'Work Experience',
  education: 'Education',
  skills: 'Skills',
  projects: 'Projects',
  certifications: 'Certifications',
  achievements: 'Key Achievements',
  internships: 'Internships',
  awards: 'Awards & Honors',
  volunteer: 'Volunteer Experience',
  hobbies: 'Hobbies & Interests',
  references: 'References',
  publications: 'Publications',
  custom: 'Additional Information',
};

export interface SectionHeadingProps {
  title: string;
  primary: string;
  secondary: string;
  styleMode?: HeadingStyle;
  inverted?: boolean;
  fontSize: number;
  centered?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  primary,
  secondary,
  styleMode = 'underline',
  inverted = false,
  fontSize,
  centered = false,
}) => {
  const color = inverted ? '#ffffff' : primary;
  const accent = inverted ? '#cbd5e1' : secondary;
  const size = Math.max(9.5, fontSize + 1.5);

  if (styleMode === 'boxed') {
    return (
      <div
        style={{
          backgroundColor: inverted ? 'rgba(255,255,255,0.14)' : hexToRgba(primary, 0.08),
          border: `1px solid ${inverted ? 'rgba(255,255,255,0.28)' : hexToRgba(primary, 0.2)}`,
          color,
          fontSize: `${size - 0.5}px`,
          fontWeight: 700,
          letterSpacing: '0.07em',
          textTransform: 'uppercase',
          padding: '4px 10px',
          marginBottom: '8px',
          borderRadius: '3px',
          textAlign: centered ? 'center' : 'left',
        }}
      >
        {title}
      </div>
    );
  }

  if (styleMode === 'accent-rule') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        {centered && (
          <span style={{ flex: 1, height: '1px', backgroundColor: hexToRgba(accent, 0.4) }} />
        )}
        <span
          style={{
            color,
            fontSize: `${size}px`,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </span>
        <span style={{ flex: 1, height: '1.5px', backgroundColor: hexToRgba(accent, 0.55) }} />
      </div>
    );
  }

  if (styleMode === 'uppercase') {
    return (
      <h3
        style={{
          color,
          fontSize: `${size}px`,
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          borderBottom: `1px solid ${inverted ? 'rgba(255,255,255,0.35)' : hexToRgba(primary, 0.25)}`,
          paddingBottom: '4px',
          marginBottom: '8px',
          textAlign: centered ? 'center' : 'left',
        }}
      >
        {title}
      </h3>
    );
  }

  if (styleMode === 'clean') {
    return (
      <h3
        style={{
          color,
          fontSize: `${size + 0.5}px`,
          fontWeight: 700,
          letterSpacing: '-0.01em',
          marginBottom: '7px',
          textAlign: centered ? 'center' : 'left',
        }}
      >
        {title}
      </h3>
    );
  }

  return (
    <h3
      style={{
        color,
        fontSize: `${size}px`,
        fontWeight: 700,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        borderBottom: `1.5px solid ${accent}`,
        paddingBottom: '3px',
        marginBottom: '8px',
        textAlign: centered ? 'center' : 'left',
      }}
    >
      {title}
    </h3>
  );
};

export const ContactLinks: React.FC<{
  resume: ResumeData;
  color?: string;
  separator?: string;
  layout?: 'row' | 'stack';
  fontSize?: number;
}> = ({ resume, color = '#475569', separator = ' · ', layout = 'row', fontSize = 9.5 }) => {
  const { personal } = resume;
  const items: Array<{ label: string; href?: string }> = [];
  if (personal.email.trim()) items.push({ label: personal.email.trim(), href: `mailto:${personal.email.trim()}` });
  if (personal.phone.trim()) items.push({ label: personal.phone.trim(), href: `tel:${personal.phone.replace(/\s+/g, '')}` });
  if (personal.location.trim()) items.push({ label: personal.location.trim() });
  if (personal.linkedin.trim()) items.push({ label: personal.linkedin.trim(), href: normalizeUrl(personal.linkedin) });
  if (personal.portfolio.trim()) items.push({ label: personal.portfolio.trim(), href: normalizeUrl(personal.portfolio) });

  if (items.length === 0) return null;

  if (layout === 'stack') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: `${fontSize}px`, color }}>
        {items.map((item, idx) =>
          item.href ? (
            <a
              key={idx}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              style={{ color, wordBreak: 'break-word' }}
            >
              {item.label}
            </a>
          ) : (
            <span key={idx} style={{ color, wordBreak: 'break-word' }}>
              {item.label}
            </span>
          ),
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        rowGap: '2px',
        fontSize: `${fontSize}px`,
        color,
      }}
    >
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <span style={{ margin: '0 6px', opacity: 0.55 }}>{separator}</span>}
          {item.href ? (
            <a
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              style={{ color }}
            >
              {item.label}
            </a>
          ) : (
            <span>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export const ProfileAvatar: React.FC<{
  url: string;
  name: string;
  size?: number;
  shape?: 'circle' | 'rounded' | 'square';
  borderColor?: string;
}> = ({ url, name, size = 76, shape = 'circle', borderColor = '#cbd5e1' }) => {
  if (!url) return null;
  const radius = shape === 'circle' ? '9999px' : shape === 'rounded' ? '8px' : '2px';
  return (
    <img
      src={url}
      alt={name || 'Profile portrait'}
      crossOrigin="anonymous"
      referrerPolicy="no-referrer"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'cover',
        objectPosition: 'center top',
        borderRadius: radius,
        border: `2px solid ${borderColor}`,
        flexShrink: 0,
        display: 'block',
      }}
    />
  );
};

export const SkillDisplay: React.FC<{
  skills: SkillItem[];
  primary: string;
  secondary: string;
  showProficiency: boolean;
  inverted?: boolean;
  mode?: 'grouped' | 'bars' | 'tags' | 'inline';
  fontSize: number;
}> = ({
  skills,
  primary,
  secondary,
  showProficiency,
  inverted = false,
  mode = 'grouped',
  fontSize,
}) => {
  if (skills.length === 0) return null;
  const textColor = inverted ? '#f1f5f9' : '#334155';
  const headingColor = inverted ? '#cbd5e1' : primary;

  if (mode === 'bars') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {skills.map((s) => (
          <div key={s.id} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: `${fontSize - 0.5}px`, color: textColor }}>
              <span style={{ fontWeight: 500 }}>{s.name}</span>
              {showProficiency && <span style={{ opacity: 0.72, fontSize: `${fontSize - 1.5}px` }}>{s.level}/5</span>}
            </div>
            {showProficiency && (
              <div
                style={{
                  width: '100%',
                  height: '4px',
                  borderRadius: '999px',
                  backgroundColor: inverted ? 'rgba(255,255,255,0.18)' : '#e2e8f0',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${(s.level / 5) * 100}%`,
                    height: '100%',
                    borderRadius: '999px',
                    backgroundColor: inverted ? '#c7d2fe' : secondary,
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (mode === 'tags') {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
        {skills.map((s) => (
          <span
            key={s.id}
            style={{
              fontSize: `${fontSize - 0.8}px`,
              color: inverted ? '#ffffff' : primary,
              backgroundColor: inverted ? 'rgba(255,255,255,0.14)' : hexToRgba(primary, 0.08),
              border: `1px solid ${inverted ? 'rgba(255,255,255,0.22)' : hexToRgba(primary, 0.16)}`,
              padding: '2px 7px',
              borderRadius: '3px',
              lineHeight: 1.35,
            }}
          >
            {s.name}
          </span>
        ))}
      </div>
    );
  }

  const tech = skills.filter((s) => s.category === 'technical');
  const soft = skills.filter((s) => s.category === 'soft');
  const lang = skills.filter((s) => s.category === 'language');

  if (mode === 'inline') {
    return (
      <div style={{ fontSize: `${fontSize}px`, color: textColor, lineHeight: 1.5 }}>
        {skills.map((s) => s.name).join(' · ')}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: `${fontSize}px`, color: textColor }}>
      {tech.length > 0 && (
        <div>
          <strong style={{ color: headingColor, fontWeight: 600 }}>Technical: </strong>
          <span>{tech.map((s) => (showProficiency ? `${s.name}` : s.name)).join(', ')}</span>
        </div>
      )}
      {soft.length > 0 && (
        <div>
          <strong style={{ color: headingColor, fontWeight: 600 }}>Core Strengths: </strong>
          <span>{soft.map((s) => s.name).join(', ')}</span>
        </div>
      )}
      {lang.length > 0 && (
        <div>
          <strong style={{ color: headingColor, fontWeight: 600 }}>Languages: </strong>
          <span>
            {lang
              .map((s) =>
                showProficiency
                  ? `${s.name} (${s.level >= 5 ? 'Fluent' : s.level === 4 ? 'Proficient' : s.level === 3 ? 'Intermediate' : 'Basic'})`
                  : s.name,
              )
              .join(', ')}
          </span>
        </div>
      )}
    </div>
  );
};

export interface RenderSectionBodyProps {
  resume: ResumeData;
  sectionKey: SectionKey;
  primary: string;
  secondary: string;
  fontSize: number;
  lineSpacing: number;
  inverted?: boolean;
  timelineDots?: boolean;
  skillMode?: 'grouped' | 'bars' | 'tags' | 'inline';
  compact?: boolean;
}

export const SectionBody: React.FC<RenderSectionBodyProps> = ({
  resume,
  sectionKey,
  primary,
  secondary,
  fontSize,
  lineSpacing,
  inverted = false,
  timelineDots = false,
  skillMode = 'grouped',
  compact = false,
}) => {
  const bodyColor = inverted ? '#e2e8f0' : '#334155';
  const titleColor = inverted ? '#ffffff' : '#0f172a';
  const mutedColor = inverted ? '#cbd5e1' : '#64748b';
  const accentColor = inverted ? '#c7d2fe' : secondary;

  switch (sectionKey) {
    case 'summary':
      return (
        <p style={{ fontSize: `${fontSize}px`, lineHeight: lineSpacing, color: bodyColor, margin: 0 }}>
          {resume.summary}
        </p>
      );

    case 'experience':
    case 'internships': {
      const list = sectionKey === 'experience' ? resume.experience : resume.internships;
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: compact ? '8px' : '11px',
            borderLeft: timelineDots ? `1.5px solid ${hexToRgba(secondary, 0.35)}` : undefined,
            paddingLeft: timelineDots ? '14px' : undefined,
            marginLeft: timelineDots ? '4px' : undefined,
          }}
        >
          {list.map((exp) => {
            const resp = splitBulletLines(exp.responsibilities);
            const ach = splitBulletLines(exp.achievements);
            return (
              <div key={exp.id} className="resume-entry" style={{ position: 'relative' }}>
                {timelineDots && (
                  <span
                    style={{
                      position: 'absolute',
                      left: '-19.5px',
                      top: '5px',
                      width: '9px',
                      height: '9px',
                      borderRadius: '9999px',
                      backgroundColor: secondary,
                      border: '2px solid #ffffff',
                    }}
                  />
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                  <div>
                    <span style={{ fontSize: `${fontSize + 0.8}px`, fontWeight: 700, color: titleColor }}>
                      {exp.role || 'Role'}
                    </span>
                    {exp.company && (
                      <span style={{ fontSize: `${fontSize + 0.2}px`, fontWeight: 500, color: accentColor }}>
                        {' '}— {exp.company}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: `${fontSize - 0.8}px`, color: mutedColor, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                    {[exp.startDate, exp.current ? 'Present' : exp.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                {exp.location && (
                  <div style={{ fontSize: `${fontSize - 0.9}px`, color: mutedColor, marginBottom: '3px' }}>
                    {exp.location}
                  </div>
                )}
                {(resp.length > 0 || ach.length > 0) && (
                  <ul
                    style={{
                      margin: '3px 0 0 0',
                      paddingLeft: '17px',
                      listStyleType: 'disc',
                      listStylePosition: 'outside',
                      fontSize: `${fontSize - 0.1}px`,
                      lineHeight: lineSpacing,
                      color: bodyColor,
                    }}
                  >
                    {resp.map((line, i) => (
                      <li key={`r-${i}`} style={{ marginBottom: '1.5px' }}>{line}</li>
                    ))}
                    {ach.map((line, i) => (
                      <li key={`a-${i}`} style={{ marginBottom: '1.5px', fontWeight: 500 }}>
                        {line}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'education':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? '6px' : '9px' }}>
          {resume.education.map((edu) => (
            <div key={edu.id} className="resume-entry">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                <span style={{ fontSize: `${fontSize + 0.5}px`, fontWeight: 700, color: titleColor }}>
                  {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') || 'Degree'}
                </span>
                <span style={{ fontSize: `${fontSize - 0.8}px`, color: mutedColor, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                  {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px', fontSize: `${fontSize - 0.1}px`, color: bodyColor }}>
                <span>{[edu.institution, edu.location].filter(Boolean).join(', ')}</span>
                {edu.grade && <span style={{ color: accentColor, fontWeight: 600 }}>{edu.grade}</span>}
              </div>
            </div>
          ))}
        </div>
      );

    case 'skills':
      return (
        <SkillDisplay
          skills={resume.skills}
          primary={primary}
          secondary={secondary}
          showProficiency={resume.customization.showSkillProficiency}
          inverted={inverted}
          mode={skillMode}
          fontSize={fontSize}
        />
      );

    case 'projects':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? '6px' : '9px' }}>
          {resume.projects.map((proj) => (
            <div key={proj.id} className="resume-entry">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px' }}>
                <div>
                  <span style={{ fontSize: `${fontSize + 0.5}px`, fontWeight: 700, color: titleColor }}>
                    {proj.name}
                  </span>
                  {proj.role && (
                    <span style={{ fontSize: `${fontSize - 0.3}px`, color: mutedColor }}> · {proj.role}</span>
                  )}
                </div>
                <span style={{ fontSize: `${fontSize - 0.9}px`, color: mutedColor, whiteSpace: 'nowrap' }}>
                  {[proj.startDate, proj.endDate].filter(Boolean).join(' – ')}
                </span>
              </div>
              {(proj.techStack || proj.link) && (
                <div style={{ fontSize: `${fontSize - 0.8}px`, color: accentColor, marginBottom: '2px' }}>
                  <span>{proj.techStack}</span>
                  {proj.techStack && proj.link && <span> · </span>}
                  {proj.link && (
                    <a href={normalizeUrl(proj.link)} target="_blank" rel="noreferrer" style={{ color: accentColor }}>
                      {proj.link}
                    </a>
                  )}
                </div>
              )}
              {proj.description && (
                <p style={{ margin: 0, fontSize: `${fontSize - 0.1}px`, lineHeight: lineSpacing, color: bodyColor }}>
                  {proj.description}
                </p>
              )}
            </div>
          ))}
        </div>
      );

    case 'certifications':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {resume.certifications.map((cert) => (
            <div key={cert.id} className="resume-entry" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px', fontSize: `${fontSize}px` }}>
              <div>
                <span style={{ fontWeight: 600, color: titleColor }}>{cert.name}</span>
                {cert.issuer && <span style={{ color: bodyColor }}> — {cert.issuer}</span>}
                {cert.credentialId && (
                  <span style={{ fontSize: `${fontSize - 1}px`, color: mutedColor }}> ({cert.credentialId})</span>
                )}
              </div>
              <span style={{ fontSize: `${fontSize - 0.8}px`, color: mutedColor, whiteSpace: 'nowrap' }}>{cert.date}</span>
            </div>
          ))}
        </div>
      );

    case 'achievements':
    case 'awards':
    case 'volunteer':
    case 'publications': {
      const items = resume[sectionKey];
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {items.map((item) => (
            <div key={item.id} className="resume-entry">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px' }}>
                <div>
                  <span style={{ fontSize: `${fontSize + 0.2}px`, fontWeight: 600, color: titleColor }}>{item.title}</span>
                  {item.subtitle && <span style={{ fontSize: `${fontSize - 0.3}px`, color: accentColor }}> — {item.subtitle}</span>}
                </div>
                <span style={{ fontSize: `${fontSize - 0.9}px`, color: mutedColor, whiteSpace: 'nowrap' }}>{item.date}</span>
              </div>
              {item.description && (
                <p style={{ margin: '1px 0 0 0', fontSize: `${fontSize - 0.2}px`, lineHeight: lineSpacing, color: bodyColor }}>
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      );
    }

    case 'hobbies':
      return (
        <div style={{ fontSize: `${fontSize}px`, color: bodyColor, lineHeight: lineSpacing }}>
          {resume.hobbies.filter((h) => h.trim()).join(' · ')}
        </div>
      );

    case 'references':
      return (
        <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : '1fr 1fr', gap: '10px' }}>
          {resume.references.map((ref) => (
            <div key={ref.id} className="resume-entry" style={{ fontSize: `${fontSize - 0.2}px`, color: bodyColor }}>
              <div style={{ fontWeight: 700, color: titleColor }}>{ref.name}</div>
              <div>{[ref.title, ref.company].filter(Boolean).join(', ')}</div>
              <div style={{ color: mutedColor, fontSize: `${fontSize - 0.8}px` }}>
                {ref.email && (
                  <a href={`mailto:${ref.email}`} style={{ color: mutedColor }}>
                    {ref.email}
                  </a>
                )}
                {ref.email && ref.phone && ' · '}
                {ref.phone && (
                  <a href={`tel:${ref.phone.replace(/\s+/g, '')}`} style={{ color: mutedColor }}>
                    {ref.phone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      );

    case 'custom':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {resume.customSections.map((cs) => (
            <div key={cs.id} className="resume-entry">
              <div style={{ fontSize: `${fontSize + 0.5}px`, fontWeight: 700, color: primary, marginBottom: '4px' }}>
                {cs.heading}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {cs.items.map((item) => (
                  <div key={item.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                      <span style={{ fontWeight: 600, color: titleColor, fontSize: `${fontSize}px` }}>
                        {item.title}
                        {item.subtitle ? ` — ${item.subtitle}` : ''}
                      </span>
                      <span style={{ fontSize: `${fontSize - 0.8}px`, color: mutedColor }}>{item.date}</span>
                    </div>
                    {item.description && (
                      <p style={{ margin: '1px 0 0 0', fontSize: `${fontSize - 0.2}px`, lineHeight: lineSpacing, color: bodyColor }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
};

export interface TemplateLayoutProps {
  resume: ResumeData;
  layoutVariant: string;
}
