import React, { useRef, useState } from 'react';
import {
  ChevronDown,
  ImagePlus,
  Plus,
  Trash2,
} from 'lucide-react';
import type {
  CertificationItem,
  CustomSectionItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ReferenceItem,
  ResumeData,
  SectionKey,
  SimpleDetailItem,
  SkillItem,
  ValidationErrors,
} from '../../types/resume';
import { createId } from '../../utils/resumeLogic';

interface ContentFormProps {
  resume: ResumeData;
  errors: ValidationErrors;
  onChange: (updater: (prev: ResumeData) => ResumeData) => void;
  onRequestDelete: (title: string, message: string, onConfirm: () => void) => void;
}

const inputCls =
  'w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none transition-colors';
const labelCls = 'block text-xs font-medium text-slate-600 mb-1';

type FormSectionId =
  | 'personal'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'achievements'
  | 'internships'
  | 'awards'
  | 'volunteer'
  | 'publications'
  | 'hobbies'
  | 'references'
  | 'custom';

interface AccordionProps {
  id: FormSectionId;
  title: string;
  meta?: string;
  expanded: boolean;
  onToggle: (id: FormSectionId) => void;
  children: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({
  id,
  title,
  meta,
  expanded,
  onToggle,
  children,
}) => (
  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
    <button
      type="button"
      onClick={() => onToggle(id)}
      aria-expanded={expanded}
      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm font-semibold text-slate-900 truncate">{title}</span>
        {meta && <span className="text-xs text-slate-400 tabular-nums shrink-0">{meta}</span>}
      </div>
      <ChevronDown
        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
          expanded ? 'rotate-180 text-indigo-700' : ''
        }`}
      />
    </button>
    {expanded && <div className="px-4 pb-4 pt-2 border-t border-slate-100 space-y-3">{children}</div>}
  </div>
);

export const ContentForm: React.FC<ContentFormProps> = ({
  resume,
  errors,
  onChange,
  onRequestDelete,
}) => {
  const [openSection, setOpenSection] = useState<FormSectionId>('personal');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<'technical' | 'soft' | 'language'>('technical');
  const [newSkillLevel, setNewSkillLevel] = useState(4);
  const [newHobby, setNewHobby] = useState('');
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const toggleSection = (id: FormSectionId) => {
    setOpenSection((prev) => (prev === id ? 'personal' : id));
  };

  const ensureVisible = (prev: ResumeData, key: SectionKey): ResumeData => ({
    ...prev,
    customization: {
      ...prev.customization,
      visibleSections: {
        ...prev.customization.visibleSections,
        [key]: true,
      },
    },
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === 'string' ? reader.result : '';
      onChange((prev) => ({
        ...prev,
        personal: { ...prev.personal, photoUrl: url },
        customization: { ...prev.customization, showPhoto: true },
      }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const addExperience = (kind: 'experience' | 'internships') => {
    const item: ExperienceItem = {
      id: createId(kind === 'experience' ? 'exp' : 'int'),
      company: '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      responsibilities: '',
      achievements: '',
    };
    onChange((prev) => ({
      ...ensureVisible(prev, kind),
      [kind]: [...prev[kind], item],
    }));
  };

  const updateExperience = (
    kind: 'experience' | 'internships',
    id: string,
    patch: Partial<ExperienceItem>,
  ) => {
    onChange((prev) => ({
      ...prev,
      [kind]: prev[kind].map((it) => (it.id === id ? { ...it, ...patch } : it)),
    }));
  };

  const deleteExperience = (kind: 'experience' | 'internships', id: string, label: string) => {
    onRequestDelete(
      `Remove ${kind === 'experience' ? 'experience' : 'internship'}?`,
      `This will permanently remove "${label || 'Untitled entry'}" from your draft.`,
      () =>
        onChange((prev) => ({
          ...prev,
          [kind]: prev[kind].filter((it) => it.id !== id),
        })),
    );
  };

  const addEducation = () => {
    const item: EducationItem = {
      id: createId('edu'),
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      grade: '',
      location: '',
    };
    onChange((prev) => ({
      ...ensureVisible(prev, 'education'),
      education: [...prev.education, item],
    }));
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newSkillName.trim();
    if (!name) return;
    const skill: SkillItem = {
      id: createId('sk'),
      name,
      category: newSkillCategory,
      level: newSkillLevel,
    };
    onChange((prev) => ({
      ...ensureVisible(prev, 'skills'),
      skills: [...prev.skills, skill],
    }));
    setNewSkillName('');
  };

  const addProject = () => {
    const item: ProjectItem = {
      id: createId('proj'),
      name: '',
      role: '',
      techStack: '',
      link: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    onChange((prev) => ({
      ...ensureVisible(prev, 'projects'),
      projects: [...prev.projects, item],
    }));
  };

  const addCertification = () => {
    const item: CertificationItem = {
      id: createId('cert'),
      name: '',
      issuer: '',
      date: '',
      credentialId: '',
    };
    onChange((prev) => ({
      ...ensureVisible(prev, 'certifications'),
      certifications: [...prev.certifications, item],
    }));
  };

  const addSimpleItem = (key: 'achievements' | 'awards' | 'volunteer' | 'publications') => {
    const item: SimpleDetailItem = {
      id: createId(key),
      title: '',
      subtitle: '',
      date: '',
      description: '',
    };
    onChange((prev) => ({
      ...ensureVisible(prev, key),
      [key]: [...prev[key], item],
    }));
  };

  const addReference = () => {
    const item: ReferenceItem = {
      id: createId('ref'),
      name: '',
      title: '',
      company: '',
      email: '',
      phone: '',
    };
    onChange((prev) => ({
      ...ensureVisible(prev, 'references'),
      references: [...prev.references, item],
    }));
  };

  const addCustomSection = () => {
    const item: CustomSectionItem = {
      id: createId('custom'),
      heading: 'Custom Section',
      items: [
        {
          id: createId('citem'),
          title: '',
          subtitle: '',
          date: '',
          description: '',
        },
      ],
    };
    onChange((prev) => ({
      ...ensureVisible(prev, 'custom'),
      customSections: [...prev.customSections, item],
    }));
  };

  const renderSimpleSection = (
    key: 'achievements' | 'awards' | 'volunteer' | 'publications',
    title: string,
    singular: string,
    subtitleLabel: string,
  ) => (
    <Accordion
      id={key}
      title={title}
      expanded={openSection === key}
      onToggle={toggleSection}
      meta={resume[key].length > 0 ? `${resume[key].length}` : undefined}
    >
      {resume[key].length === 0 ? (
        <p className="text-xs text-slate-500">No {title.toLowerCase()} added yet.</p>
      ) : (
        resume[key].map((item) => (
          <div key={item.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 truncate">
                {item.title || `New ${singular}`}
              </span>
              <button
                type="button"
                aria-label={`Delete ${item.title || singular}`}
                onClick={() =>
                  onRequestDelete(
                    `Delete ${singular}?`,
                    `Remove "${item.title || singular}" from ${title}?`,
                    () =>
                      onChange((prev) => ({
                        ...prev,
                        [key]: prev[key].filter((x) => x.id !== item.id),
                      })),
                  )
                }
                className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className={labelCls}>Title</label>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      [key]: prev[key].map((x) => (x.id === item.id ? { ...x, title: e.target.value } : x)),
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>{subtitleLabel}</label>
                <input
                  type="text"
                  value={item.subtitle}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      [key]: prev[key].map((x) => (x.id === item.id ? { ...x, subtitle: e.target.value } : x)),
                    }))
                  }
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Date / Year</label>
              <input
                type="text"
                value={item.date}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    [key]: prev[key].map((x) => (x.id === item.id ? { ...x, date: e.target.value } : x)),
                  }))
                }
                className={inputCls}
                placeholder="e.g. 2024"
              />
            </div>
            <div>
              <label className={labelCls}>Description</label>
              <textarea
                rows={2}
                value={item.description}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    [key]: prev[key].map((x) => (x.id === item.id ? { ...x, description: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
            </div>
          </div>
        ))
      )}
      <button
        type="button"
        onClick={() => addSimpleItem(key)}
        className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-800 hover:bg-indigo-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" />
        Add {singular}
      </button>
    </Accordion>
  );

  return (
    <div className="space-y-2.5 pb-10">
      {/* Personal Info */}
      <Accordion id="personal" title="Personal Information" expanded={openSection === 'personal'} onToggle={toggleSection}>
        <div className="flex items-center gap-3 pb-2">
          <div className="w-14 h-14 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
            {resume.personal.photoUrl ? (
              <img
                src={resume.personal.photoUrl}
                alt="Profile preview"
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <ImagePlus className="w-5 h-5 text-slate-400" />
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => photoInputRef.current?.click()}
              className="px-3 py-1.5 text-xs font-medium text-indigo-900 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer"
            >
              {resume.personal.photoUrl ? 'Change Photo' : 'Upload Photo'}
            </button>
            {resume.personal.photoUrl && (
              <button
                type="button"
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    personal: { ...prev.personal, photoUrl: '' },
                  }))
                }
                className="px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 cursor-pointer"
              >
                Remove
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="field-fullName" className={labelCls}>Full Name *</label>
            <input
              id="field-fullName"
              type="text"
              value={resume.personal.fullName}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, fullName: e.target.value },
                }))
              }
              placeholder="e.g. Priya Nair"
              className={`${inputCls} ${errors.fullName ? 'border-rose-400' : ''}`}
            />
            {errors.fullName && <p className="mt-1 text-[11px] text-rose-600">{errors.fullName}</p>}
          </div>
          <div>
            <label htmlFor="field-jobTitle" className={labelCls}>Professional Title</label>
            <input
              id="field-jobTitle"
              type="text"
              value={resume.personal.jobTitle}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, jobTitle: e.target.value },
                }))
              }
              placeholder="e.g. Senior Full-Stack Engineer"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="field-email" className={labelCls}>Email Address</label>
            <input
              id="field-email"
              type="email"
              value={resume.personal.email}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, email: e.target.value },
                }))
              }
              placeholder="name@domain.com"
              className={`${inputCls} ${errors.email ? 'border-rose-400' : ''}`}
            />
            {errors.email && <p className="mt-1 text-[11px] text-rose-600">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="field-phone" className={labelCls}>Phone Number</label>
            <input
              id="field-phone"
              type="tel"
              value={resume.personal.phone}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, phone: e.target.value },
                }))
              }
              placeholder="+1 (415) 555-0184"
              className={`${inputCls} ${errors.phone ? 'border-rose-400' : ''}`}
            />
            {errors.phone && <p className="mt-1 text-[11px] text-rose-600">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="field-location" className={labelCls}>Location</label>
            <input
              id="field-location"
              type="text"
              value={resume.personal.location}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, location: e.target.value },
                }))
              }
              placeholder="City, State / Country"
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="field-linkedin" className={labelCls}>LinkedIn URL</label>
            <input
              id="field-linkedin"
              type="text"
              value={resume.personal.linkedin}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, linkedin: e.target.value },
                }))
              }
              placeholder="linkedin.com/in/yourname"
              className={`${inputCls} ${errors.linkedin ? 'border-rose-400' : ''}`}
            />
            {errors.linkedin && <p className="mt-1 text-[11px] text-rose-600">{errors.linkedin}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="field-portfolio" className={labelCls}>Portfolio / Website</label>
            <input
              id="field-portfolio"
              type="text"
              value={resume.personal.portfolio}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, portfolio: e.target.value },
                }))
              }
              placeholder="yourportfolio.dev"
              className={`${inputCls} ${errors.portfolio ? 'border-rose-400' : ''}`}
            />
            {errors.portfolio && <p className="mt-1 text-[11px] text-rose-600">{errors.portfolio}</p>}
          </div>
          <div>
            <label htmlFor="field-dob" className={labelCls}>Date of Birth (Optional)</label>
            <input
              id="field-dob"
              type="text"
              value={resume.personal.dateOfBirth || ''}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, dateOfBirth: e.target.value },
                }))
              }
              placeholder="For International / Indian CV"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="field-nationality" className={labelCls}>Nationality (Optional)</label>
            <input
              id="field-nationality"
              type="text"
              value={resume.personal.nationality || ''}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  personal: { ...prev.personal, nationality: e.target.value },
                }))
              }
              placeholder="e.g. Indian / US Citizen"
              className={inputCls}
            />
          </div>
        </div>
      </Accordion>

      {/* Summary */}
      <Accordion id="summary" title="Professional Summary" expanded={openSection === 'summary'} onToggle={toggleSection}>
        <div>
          <label htmlFor="field-summary" className={labelCls}>
            Career objective or concise introduction
          </label>
          <textarea
            id="field-summary"
            rows={4}
            value={resume.summary}
            onChange={(e) =>
              onChange((prev) => ({
                ...ensureVisible(prev, 'summary'),
                summary: e.target.value,
              }))
            }
            placeholder="Summarize your core strengths, years of experience, and standout outcomes..."
            className={inputCls}
          />
          <p className="mt-1 text-[11px] text-slate-400 tabular-nums">
            {resume.summary.length} characters · Aim for 2–4 concise sentences.
          </p>
        </div>
      </Accordion>

      {/* Work Experience */}
      <Accordion
        id="experience"
        title="Work Experience"
        expanded={openSection === 'experience'}
        onToggle={toggleSection}
        meta={resume.experience.length > 0 ? `${resume.experience.length}` : undefined}
      >
        {resume.experience.length === 0 ? (
          <p className="text-xs text-slate-500">No work experience added yet. Add your most recent role first.</p>
        ) : (
          resume.experience.map((exp) => (
            <div key={exp.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 truncate">
                  {exp.role || exp.company ? `${exp.role || 'Role'} ${exp.company ? `· ${exp.company}` : ''}` : 'New Position'}
                </span>
                <button
                  type="button"
                  aria-label={`Delete experience ${exp.role || exp.company || 'entry'}`}
                  onClick={() => deleteExperience('experience', exp.id, exp.role || exp.company)}
                  className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelCls}>Job Title</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateExperience('experience', exp.id, { role: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Company Name</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience('experience', exp.id, { company: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Start Date</label>
                  <input
                    type="text"
                    value={exp.startDate}
                    onChange={(e) => updateExperience('experience', exp.id, { startDate: e.target.value })}
                    placeholder="e.g. Mar 2023"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>End Date</label>
                  <input
                    type="text"
                    value={exp.current ? 'Present' : exp.endDate}
                    disabled={exp.current}
                    onChange={(e) => updateExperience('experience', exp.id, { endDate: e.target.value })}
                    placeholder="e.g. Feb 2025"
                    className={`${inputCls} disabled:bg-slate-100 disabled:text-slate-500`}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => updateExperience('experience', exp.id, { current: e.target.checked })}
                    className="rounded border-slate-300 text-indigo-700"
                  />
                  Currently working here
                </label>
                <input
                  type="text"
                  value={exp.location}
                  onChange={(e) => updateExperience('experience', exp.id, { location: e.target.value })}
                  placeholder="Location"
                  className="px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-md w-40"
                />
              </div>
              <div>
                <label className={labelCls}>Responsibilities (one bullet per line)</label>
                <textarea
                  rows={3}
                  value={exp.responsibilities}
                  onChange={(e) => updateExperience('experience', exp.id, { responsibilities: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Key Achievements (one bullet per line)</label>
                <textarea
                  rows={2}
                  value={exp.achievements}
                  onChange={(e) => updateExperience('experience', exp.id, { achievements: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
          ))
        )}
        <button
          type="button"
          onClick={() => addExperience('experience')}
          className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-800 hover:bg-indigo-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Work Experience
        </button>
      </Accordion>

      {/* Education */}
      <Accordion
        id="education"
        title="Education"
        expanded={openSection === 'education'}
        onToggle={toggleSection}
        meta={resume.education.length > 0 ? `${resume.education.length}` : undefined}
      >
        {resume.education.length === 0 ? (
          <p className="text-xs text-slate-500">No education entries added yet.</p>
        ) : (
          resume.education.map((edu) => (
            <div key={edu.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 truncate">
                  {edu.degree || edu.institution || 'New Education'}
                </span>
                <button
                  type="button"
                  aria-label={`Delete education ${edu.degree || edu.institution || 'entry'}`}
                  onClick={() =>
                    onRequestDelete(
                      'Delete education entry?',
                      `Remove "${edu.degree || edu.institution || 'this education entry'}"?`,
                      () =>
                        onChange((prev) => ({
                          ...prev,
                          education: prev.education.filter((x) => x.id !== edu.id),
                        })),
                    )
                  }
                  className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Institution Name</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        education: prev.education.map((x) =>
                          x.id === edu.id ? { ...x, institution: e.target.value } : x,
                        ),
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        education: prev.education.map((x) =>
                          x.id === edu.id ? { ...x, degree: e.target.value } : x,
                        ),
                      }))
                    }
                    placeholder="e.g. B.Tech / M.S."
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Field of Study</label>
                  <input
                    type="text"
                    value={edu.fieldOfStudy}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        education: prev.education.map((x) =>
                          x.id === edu.id ? { ...x, fieldOfStudy: e.target.value } : x,
                        ),
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Start Year</label>
                  <input
                    type="text"
                    value={edu.startDate}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        education: prev.education.map((x) =>
                          x.id === edu.id ? { ...x, startDate: e.target.value } : x,
                        ),
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>End Year</label>
                  <input
                    type="text"
                    value={edu.endDate}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        education: prev.education.map((x) =>
                          x.id === edu.id ? { ...x, endDate: e.target.value } : x,
                        ),
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Grade / GPA / Percentage</label>
                  <input
                    type="text"
                    value={edu.grade}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        education: prev.education.map((x) =>
                          x.id === edu.id ? { ...x, grade: e.target.value } : x,
                        ),
                      }))
                    }
                    placeholder="e.g. 3.85 / 4.0 GPA or 89%"
                    className={inputCls}
                  />
                </div>
              </div>
            </div>
          ))
        )}
        <button
          type="button"
          onClick={addEducation}
          className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-800 hover:bg-indigo-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Education
        </button>
      </Accordion>

      {/* Skills */}
      <Accordion
        id="skills"
        title="Skills & Languages"
        expanded={openSection === 'skills'}
        onToggle={toggleSection}
        meta={resume.skills.length > 0 ? `${resume.skills.length}` : undefined}
      >
        <form onSubmit={handleAddSkill} className="space-y-2.5 bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label htmlFor="new-skill-name" className={labelCls}>Skill Name</label>
              <input
                id="new-skill-name"
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="e.g. Python, Leadership, French"
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="new-skill-cat" className={labelCls}>Category</label>
              <select
                id="new-skill-cat"
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value as 'technical' | 'soft' | 'language')}
                className={inputCls}
              >
                <option value="technical">Technical Skill</option>
                <option value="soft">Soft Skill</option>
                <option value="language">Language</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <label className="text-xs text-slate-600 flex items-center gap-2">
              Proficiency:
              <input
                type="range"
                min={1}
                max={5}
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                className="w-24 accent-indigo-700"
              />
              <span className="font-semibold text-indigo-900 tabular-nums">{newSkillLevel}/5</span>
            </label>
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-900 hover:bg-indigo-800 cursor-pointer"
            >
              Add Skill
            </button>
          </div>
        </form>

        {resume.skills.length === 0 ? (
          <p className="text-xs text-slate-500">Add technical skills, soft skills, and languages above.</p>
        ) : (
          <div className="space-y-1.5">
            {resume.skills.map((skill) => (
              <div
                key={skill.id}
                className="flex items-center justify-between gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
              >
                <div className="min-w-0">
                  <span className="font-medium text-slate-900">{skill.name}</span>
                  <span className="text-slate-400"> · {skill.category}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    aria-label={`Proficiency for ${skill.name}`}
                    value={skill.level}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        skills: prev.skills.map((s) =>
                          s.id === skill.id ? { ...s, level: Number(e.target.value) } : s,
                        ),
                      }))
                    }
                    className="text-[11px] bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5"
                  >
                    {[1, 2, 3, 4, 5].map((lv) => (
                      <option key={lv} value={lv}>
                        {lv}/5
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    aria-label={`Remove skill ${skill.name}`}
                    onClick={() =>
                      onChange((prev) => ({
                        ...prev,
                        skills: prev.skills.filter((s) => s.id !== skill.id),
                      }))
                    }
                    className="text-slate-400 hover:text-rose-600 p-0.5 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Accordion>

      {/* Projects */}
      <Accordion
        id="projects"
        title="Projects"
        expanded={openSection === 'projects'}
        onToggle={toggleSection}
        meta={resume.projects.length > 0 ? `${resume.projects.length}` : undefined}
      >
        {resume.projects.map((proj) => (
          <div key={proj.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700 truncate">{proj.name || 'New Project'}</span>
              <button
                type="button"
                aria-label={`Delete project ${proj.name || 'entry'}`}
                onClick={() =>
                  onRequestDelete('Delete project?', `Remove "${proj.name || 'this project'}"?`, () =>
                    onChange((prev) => ({
                      ...prev,
                      projects: prev.projects.filter((x) => x.id !== proj.id),
                    })),
                  )
                }
                className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className={labelCls}>Project Name</label>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      projects: prev.projects.map((x) => (x.id === proj.id ? { ...x, name: e.target.value } : x)),
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Role</label>
                <input
                  type="text"
                  value={proj.role}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      projects: prev.projects.map((x) => (x.id === proj.id ? { ...x, role: e.target.value } : x)),
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Technologies Used</label>
                <input
                  type="text"
                  value={proj.techStack}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      projects: prev.projects.map((x) => (x.id === proj.id ? { ...x, techStack: e.target.value } : x)),
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Project Link</label>
                <input
                  type="text"
                  value={proj.link}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      projects: prev.projects.map((x) => (x.id === proj.id ? { ...x, link: e.target.value } : x)),
                    }))
                  }
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Description</label>
              <textarea
                rows={2}
                value={proj.description}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    projects: prev.projects.map((x) => (x.id === proj.id ? { ...x, description: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addProject}
          className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-800 hover:bg-indigo-50 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </Accordion>

      {/* Certifications */}
      <Accordion
        id="certifications"
        title="Certifications"
        expanded={openSection === 'certifications'}
        onToggle={toggleSection}
        meta={resume.certifications.length > 0 ? `${resume.certifications.length}` : undefined}
      >
        {resume.certifications.map((cert) => (
          <div key={cert.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 truncate">{cert.name || 'New Certification'}</span>
              <button
                type="button"
                aria-label={`Delete certification ${cert.name || 'entry'}`}
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    certifications: prev.certifications.filter((x) => x.id !== cert.id),
                  }))
                }
                className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Certification Name"
                value={cert.name}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((x) => (x.id === cert.id ? { ...x, name: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Issuer"
                value={cert.issuer}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((x) => (x.id === cert.id ? { ...x, issuer: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Year"
                value={cert.date}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((x) => (x.id === cert.id ? { ...x, date: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Credential ID (optional)"
                value={cert.credentialId}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((x) =>
                      x.id === cert.id ? { ...x, credentialId: e.target.value } : x,
                    ),
                  }))
                }
                className={inputCls}
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addCertification}
          className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-800 hover:bg-indigo-50 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Certification
        </button>
      </Accordion>

      {/* Internships */}
      <Accordion
        id="internships"
        title="Internships"
        expanded={openSection === 'internships'}
        onToggle={toggleSection}
        meta={resume.internships.length > 0 ? `${resume.internships.length}` : undefined}
      >
        {resume.internships.map((exp) => (
          <div key={exp.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">{exp.role || exp.company || 'New Internship'}</span>
              <button
                type="button"
                aria-label={`Delete internship ${exp.role || exp.company || 'entry'}`}
                onClick={() => deleteExperience('internships', exp.id, exp.role || exp.company)}
                className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Role"
                value={exp.role}
                onChange={(e) => updateExperience('internships', exp.id, { role: e.target.value })}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Organization"
                value={exp.company}
                onChange={(e) => updateExperience('internships', exp.id, { company: e.target.value })}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Start Date"
                value={exp.startDate}
                onChange={(e) => updateExperience('internships', exp.id, { startDate: e.target.value })}
                className={inputCls}
              />
              <input
                type="text"
                placeholder="End Date"
                value={exp.endDate}
                onChange={(e) => updateExperience('internships', exp.id, { endDate: e.target.value })}
                className={inputCls}
              />
            </div>
            <textarea
              rows={2}
              placeholder="Key work and outcomes (one bullet per line)"
              value={exp.responsibilities}
              onChange={(e) => updateExperience('internships', exp.id, { responsibilities: e.target.value })}
              className={inputCls}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() => addExperience('internships')}
          className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-800 hover:bg-indigo-50 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Internship
        </button>
      </Accordion>

      {renderSimpleSection('achievements', 'Achievements', 'Achievement', 'Context / Metric')}
      {renderSimpleSection('awards', 'Awards & Honors', 'Award', 'Issuing Body')}
      {renderSimpleSection('volunteer', 'Volunteer Experience', 'Volunteer Role', 'Organization / Track')}
      {renderSimpleSection('publications', 'Publications', 'Publication', 'Journal / Blog')}

      {/* Hobbies */}
      <Accordion
        id="hobbies"
        title="Hobbies & Interests"
        expanded={openSection === 'hobbies'}
        onToggle={toggleSection}
        meta={resume.hobbies.length > 0 ? `${resume.hobbies.length}` : undefined}
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={newHobby}
            onChange={(e) => setNewHobby(e.target.value)}
            placeholder="e.g. Trail Running, Chess"
            className={inputCls}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && newHobby.trim()) {
                e.preventDefault();
                onChange((prev) => ({
                  ...ensureVisible(prev, 'hobbies'),
                  hobbies: [...prev.hobbies, newHobby.trim()],
                }));
                setNewHobby('');
              }
            }}
          />
          <button
            type="button"
            onClick={() => {
              if (!newHobby.trim()) return;
              onChange((prev) => ({
                ...ensureVisible(prev, 'hobbies'),
                hobbies: [...prev.hobbies, newHobby.trim()],
              }));
              setNewHobby('');
            }}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-indigo-900 rounded-lg whitespace-nowrap cursor-pointer"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {resume.hobbies.map((hobby, idx) => (
            <div key={`${hobby}-${idx}`} className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-lg text-xs text-slate-700">
              <span>{hobby}</span>
              <button
                type="button"
                aria-label={`Remove hobby ${hobby}`}
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    hobbies: prev.hobbies.filter((_, i) => i !== idx),
                  }))
                }
                className="text-slate-400 hover:text-rose-600 cursor-pointer"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </Accordion>

      {/* References */}
      <Accordion
        id="references"
        title="References"
        expanded={openSection === 'references'}
        onToggle={toggleSection}
        meta={resume.references.length > 0 ? `${resume.references.length}` : undefined}
      >
        {resume.references.map((ref) => (
          <div key={ref.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-700">{ref.name || 'New Reference'}</span>
              <button
                type="button"
                aria-label={`Delete reference ${ref.name || 'entry'}`}
                onClick={() =>
                  onChange((prev) => ({
                    ...prev,
                    references: prev.references.filter((x) => x.id !== ref.id),
                  }))
                }
                className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Full Name"
                value={ref.name}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    references: prev.references.map((x) => (x.id === ref.id ? { ...x, name: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Title"
                value={ref.title}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    references: prev.references.map((x) => (x.id === ref.id ? { ...x, title: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
              <input
                type="text"
                placeholder="Company"
                value={ref.company}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    references: prev.references.map((x) => (x.id === ref.id ? { ...x, company: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
              <input
                type="email"
                placeholder="Email"
                value={ref.email}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    references: prev.references.map((x) => (x.id === ref.id ? { ...x, email: e.target.value } : x)),
                  }))
                }
                className={inputCls}
              />
              <input
                type="tel"
                placeholder="Phone"
                value={ref.phone}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    references: prev.references.map((x) => (x.id === ref.id ? { ...x, phone: e.target.value } : x)),
                  }))
                }
                className={`${inputCls} sm:col-span-2`}
              />
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={addReference}
          className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-800 hover:bg-indigo-50 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Reference
        </button>
      </Accordion>

      {/* Custom Sections */}
      <Accordion
        id="custom"
        title="Custom Sections"
        expanded={openSection === 'custom'}
        onToggle={toggleSection}
        meta={resume.customSections.length > 0 ? `${resume.customSections.length}` : undefined}
      >
        {resume.customSections.map((cs) => (
          <div key={cs.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                aria-label="Custom section title"
                value={cs.heading}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    customSections: prev.customSections.map((x) =>
                      x.id === cs.id ? { ...x, heading: e.target.value } : x,
                    ),
                  }))
                }
                className={`${inputCls} font-semibold`}
              />
              <button
                type="button"
                aria-label={`Delete custom section ${cs.heading}`}
                onClick={() =>
                  onRequestDelete('Delete custom section?', `Remove "${cs.heading}" and its entries?`, () =>
                    onChange((prev) => ({
                      ...prev,
                      customSections: prev.customSections.filter((x) => x.id !== cs.id),
                    })),
                  )
                }
                className="text-slate-400 hover:text-rose-600 p-1 shrink-0 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            {cs.items.map((it) => (
              <div key={it.id} className="p-2.5 bg-white rounded-lg border border-slate-200 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Item Title"
                    value={it.title}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        customSections: prev.customSections.map((x) =>
                          x.id === cs.id
                            ? {
                                ...x,
                                items: x.items.map((entry) =>
                                  entry.id === it.id ? { ...entry, title: e.target.value } : entry,
                                ),
                              }
                            : x,
                        ),
                      }))
                    }
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Date / Subtitle"
                    value={it.date}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        customSections: prev.customSections.map((x) =>
                          x.id === cs.id
                            ? {
                                ...x,
                                items: x.items.map((entry) =>
                                  entry.id === it.id ? { ...entry, date: e.target.value } : entry,
                                ),
                              }
                            : x,
                        ),
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Details"
                  value={it.description}
                  onChange={(e) =>
                    onChange((prev) => ({
                      ...prev,
                      customSections: prev.customSections.map((x) =>
                        x.id === cs.id
                          ? {
                              ...x,
                              items: x.items.map((entry) =>
                                entry.id === it.id ? { ...entry, description: e.target.value } : entry,
                              ),
                            }
                          : x,
                      ),
                    }))
                  }
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        ))}
        <button
          type="button"
          onClick={addCustomSection}
          className="w-full py-2 px-3 rounded-lg border border-dashed border-indigo-300 text-indigo-800 hover:bg-indigo-50 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Custom Section
        </button>
      </Accordion>
    </div>
  );
};
