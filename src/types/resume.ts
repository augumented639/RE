export type AppView = 'landing' | 'templates' | 'editor' | 'faq' | 'guides';

export type TemplateCategory =
  | 'Modern'
  | 'Professional'
  | 'Minimalist'
  | 'Corporate'
  | 'Creative'
  | 'ATS-Friendly'
  | 'Fresher'
  | 'Student'
  | 'Experienced'
  | 'Executive'
  | 'Software Developer'
  | 'IT Professional'
  | 'Marketing'
  | 'Teacher'
  | 'Accountant'
  | 'Engineer'
  | 'Healthcare'
  | 'Sales'
  | 'Business'
  | 'Academic CV'
  | 'Two-Column'
  | 'Elegant'
  | 'Black & White'
  | 'International'
  | 'Indian Job';

export type SectionKey =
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
  | 'hobbies'
  | 'references'
  | 'publications'
  | 'custom';

export type HeadingStyle = 'clean' | 'underline' | 'uppercase' | 'accent-rule' | 'boxed';

export type FontFamilyKey =
  | 'Plus Jakarta Sans'
  | 'DM Sans'
  | 'Manrope'
  | 'Outfit'
  | 'Playfair Display'
  | 'Cormorant Garamond'
  | 'Source Serif 4'
  | 'Lora'
  | 'Oswald'
  | 'JetBrains Mono';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  photoUrl: string;
  dateOfBirth?: string;
  nationality?: string;
  languagesKnown?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  responsibilities: string;
  achievements: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  grade: string;
  location?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'technical' | 'soft' | 'language';
  level: number; // 1 to 5
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  techStack: string;
  link: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
}

export interface SimpleDetailItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
}

export interface CustomSectionItem {
  id: string;
  heading: string;
  items: SimpleDetailItem[];
}

export interface ResumeCustomization {
  primaryColor: string;
  secondaryColor: string;
  fontFamily: FontFamilyKey;
  fontSize: number; // 9 to 12 (pt scale mapped to px)
  headingStyle: HeadingStyle;
  sectionSpacing: number; // 10 to 28 px
  lineSpacing: number; // 1.25 to 1.75
  pageMargin: number; // 24 to 56 px
  showPhoto: boolean;
  showSkillProficiency: boolean;
  visibleSections: Record<SectionKey, boolean>;
  sectionOrder: SectionKey[];
}

export interface ResumeData {
  id: string;
  draftName: string;
  templateId: string;
  updatedAt: string;
  personal: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  achievements: SimpleDetailItem[];
  internships: ExperienceItem[];
  awards: SimpleDetailItem[];
  volunteer: SimpleDetailItem[];
  hobbies: string[];
  references: ReferenceItem[];
  publications: SimpleDetailItem[];
  customSections: CustomSectionItem[];
  customization: ResumeCustomization;
}

export type TemplateFamily =
  | 'executive'
  | 'sidebar'
  | 'editorial'
  | 'industry'
  | 'career';

export interface TemplateDefinition {
  id: string;
  name: string;
  category: TemplateCategory;
  family: TemplateFamily;
  layoutVariant: string;
  atsFriendly: boolean;
  supportsPhoto: boolean;
  description: string;
  bestFor: string;
  defaultPrimary: string;
  defaultSecondary: string;
  defaultFont: FontFamilyKey;
  defaultHeadingStyle: HeadingStyle;
}

export interface ValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  portfolio?: string;
}

export interface CompletionReport {
  percentage: number;
  completedCount: number;
  totalCount: number;
  missingItems: string[];
}
