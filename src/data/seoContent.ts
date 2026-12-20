export type FaqCategory =
  | 'Resume Basics'
  | 'ATS & AI Screening'
  | 'Writing with AI'
  | 'International & India'
  | 'PDF & Privacy';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  relatedTemplateId?: string;
}

export const FAQ_CATEGORIES: Array<FaqCategory | 'All'> = [
  'All',
  'Resume Basics',
  'ATS & AI Screening',
  'Writing with AI',
  'International & India',
  'PDF & Privacy',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'resume-vs-cv',
    category: 'Resume Basics',
    question: 'What is the difference between a resume and a CV?',
    answer:
      'A resume is a concise 1–2 page summary of your relevant experience, skills, and measurable outcomes tailored to a specific job opening. A CV (Curriculum Vitae) is a comprehensive, multi-page academic or professional record covering education, publications, research, grants, and awards. In the US and Canada, corporate roles request a resume while universities request a CV; in Europe, India, and parts of Asia, "CV" and "resume" are often used interchangeably.',
    relatedTemplateId: 'academic-folio',
  },
  {
    id: 'ideal-resume-length',
    category: 'Resume Basics',
    question: 'How long should my resume be in 2026?',
    answer:
      'Students, freshers, and professionals with under 7 years of experience should aim for one clean A4 page. Senior leaders, engineers with deep project histories, or specialists with 8+ years of progressive roles can comfortably use two well-balanced pages. Academic CVs and medical dossiers may run three or more pages when publications and certifications are essential.',
    relatedTemplateId: 'experienced-timeline',
  },
  {
    id: 'best-resume-format',
    category: 'Resume Basics',
    question: 'Which resume format works best: chronological, functional, or hybrid?',
    answer:
      'Reverse-chronological and hybrid formats are preferred by recruiters and Applicant Tracking Systems because they clearly connect your job titles, employers, dates, and accomplishments. Avoid purely functional formats that hide employment timelines unless you are making a major career pivot with minimal directly related work history.',
    relatedTemplateId: 'professional-signature',
  },
  {
    id: 'resume-section-order',
    category: 'Resume Basics',
    question: 'What order should sections appear on a professional resume?',
    answer:
      'Experienced professionals should lead with Contact Information, Professional Summary, Work Experience, Skills, and Education, followed by Projects or Certifications. Freshers and students should move Education, Internships, and Projects directly below the summary so hiring managers see their strongest qualifications immediately.',
    relatedTemplateId: 'fresher-launchpad',
  },
  {
    id: 'what-is-ats',
    category: 'ATS & AI Screening',
    question: 'What is an ATS and how do AI resume screeners read my file?',
    answer:
      'An Applicant Tracking System (ATS) parses uploaded resumes into structured fields—name, contact info, job titles, dates, education, and skills. Modern AI screening layers then compare those parsed fields against job requirements to rank candidate relevance. Clean single-column hierarchy, standard section headings, and real text PDFs ensure neither the parser nor the AI misses critical details.',
    relatedTemplateId: 'ats-precision',
  },
  {
    id: 'ats-templates',
    category: 'ATS & AI Screening',
    question: 'Which templates in FolioDraft are ATS-friendly?',
    answer:
      'Twenty-one of our 25 templates use clean reading order, standard section labels, and minimal decorative elements designed for accurate ATS parsing—including ATS Precision, Corporate Ledger, Pure Black & White, Balance Sheet, Developer Stack, and Bharat Standard. You can isolate them instantly using the "ATS-Friendly Only" filter in the Template Library.',
    relatedTemplateId: 'ats-precision',
  },
  {
    id: 'ats-keywords',
    category: 'ATS & AI Screening',
    question: 'How do I optimize resume keywords without keyword stuffing?',
    answer:
      'Scan the target job description for recurring tools, methodologies, credentials, and domain terms. Mirror exact phrases naturally inside your summary, work experience bullets, and skills list where they reflect real work you actually performed. Never paste hidden white text or long uncontextualized keyword dumps—modern AI screeners detect and penalize stuffing.',
    relatedTemplateId: 'software-terminal',
  },
  {
    id: 'avoid-ats-mistakes',
    category: 'ATS & AI Screening',
    question: 'What formatting mistakes cause ATS parsing errors?',
    answer:
      'Common pitfalls include placing contact details inside document headers/footers that get stripped, using image-based text screenshots instead of selectable text, relying on complex nested tables for work experience, inventing creative headings like "Where I Have Been" instead of "Work Experience," and mixing inconsistent date formats.',
  },
  {
    id: 'using-ai-resume-writing',
    category: 'Writing with AI',
    question: 'Can I use AI to write or improve my resume bullet points?',
    answer:
      'Yes—using AI to tighten phrasing, convert passive job duties into action-verb statements, and spot missing keywords from a job posting works well when you supply your own real facts and metrics. Always review and personalize every line so it reflects your genuine experience and voice.',
  },
  {
    id: 'avoid-generic-ai-tone',
    category: 'Writing with AI',
    question: 'How do I make an AI-assisted resume sound human and authentic?',
    answer:
      'Replace vague filler words such as "spearheaded transformative synergy," "dynamic results-driven visionary," or "leveraged cutting-edge solutions" with concrete verbs, tools, team sizes, and measurable outcomes. For example, write "Cut API p95 latency from 2.8s to 0.7s using Redis caching" instead of "Optimized backend performance."',
    relatedTemplateId: 'minimalist-atelier',
  },
  {
    id: 'do-recruiters-reject-ai',
    category: 'Writing with AI',
    question: 'Do recruiters or hiring managers reject resumes drafted with AI?',
    answer:
      'Recruiters rarely reject resumes simply because AI helped polish grammar or formatting. They reject generic, repetitive applications that fail to show specific achievements or copy job descriptions verbatim. Authenticity, verified metrics, and clear alignment with the role always matter most.',
  },
  {
    id: 'quantifying-achievements',
    category: 'Writing with AI',
    question: 'How should I quantify achievements if I do not have exact revenue numbers?',
    answer:
      'Use operational metrics you can honestly estimate: percentage time saved, number of users or clients supported, tickets resolved per week, bug reduction rates, project turnaround speed, test coverage improvements, or team size mentored. Concrete scope adds credibility even without revenue figures.',
  },
  {
    id: 'tailor-resume-fast',
    category: 'Writing with AI',
    question: 'Should I tailor my resume for every job application?',
    answer:
      'You do not need to rewrite everything from scratch. Keep a master draft in FolioDraft, duplicate it via Drafts & Files for each priority role, adjust your professional title and top 3 summary lines, reorder your most relevant skills, and highlight matching project outcomes.',
  },
  {
    id: 'indian-job-resume',
    category: 'International & India',
    question: 'What should an Indian job resume or campus placement CV include?',
    answer:
      'Indian corporate, PSU, and campus placement recruiters commonly look for a clear academic qualifications table showing degree, institution, passing year, and CGPA/percentage alongside internships, projects, certifications, optional passport-style photo, languages known, and a short signed declaration at the bottom. Our Bharat Standard template includes all of these out of the box.',
    relatedTemplateId: 'indian-biodata',
  },
  {
    id: 'should-include-photo',
    category: 'International & India',
    question: 'Should I include a profile photo on my resume or CV?',
    answer:
      'In the United States, Canada, and the UK, photos are usually omitted to reduce unconscious bias. In mainland Europe, parts of Asia, the Middle East, and many Indian corporate or hospitality applications, a clean neutral headshot is optional or appreciated. Every FolioDraft template lets you toggle photo visibility on or off with one click.',
    relatedTemplateId: 'international-global',
  },
  {
    id: 'international-cv-fields',
    category: 'International & India',
    question: 'Which extra details belong on a European or international CV?',
    answer:
      'International dossiers typically list language proficiency levels, nationality or work authorization status, country code on phone numbers, and clear city/country location formatting. Avoid adding sensitive IDs like passport numbers or full street addresses unless formally requested.',
    relatedTemplateId: 'international-global',
  },
  {
    id: 'pdf-clickable-links',
    category: 'PDF & Privacy',
    question: 'Are email, phone, LinkedIn, and portfolio links clickable in the downloaded PDF?',
    answer:
      'Yes. Both our direct Download PDF button and native Print-to-PDF workflow preserve clickable mailto, tel, LinkedIn, and portfolio links so recruiters can open your profiles or message you with a single click.',
  },
  {
    id: 'pdf-vs-docx',
    category: 'PDF & Privacy',
    question: 'Should I send my resume as PDF or Word DOCX?',
    answer:
      'Send PDF whenever the application allows it because PDF locks your exact A4 typography, margins, spacing, and visual hierarchy across every operating system. Only upload a DOCX file when an application portal explicitly requests Microsoft Word format.',
  },
  {
    id: 'data-privacy',
    category: 'PDF & Privacy',
    question: 'Is my resume stored privately without creating an account?',
    answer:
      'Yes. FolioDraft saves all your resume drafts locally inside your browser using LocalStorage. Your personal details, work history, and references are never uploaded to an external database, and you can export or import JSON backups anytime to transfer drafts between devices.',
  },
  {
    id: 'import-existing-pdf',
    category: 'PDF & Privacy',
    question: 'Can I import my existing resume PDF into FolioDraft?',
    answer:
      'Yes. Open Drafts & Files inside the editor and select Upload PDF to extract text directly in your browser. FolioDraft pre-fills your name, title, email, phone number, LinkedIn URL, portfolio link, and summary text so you can upgrade to any of the 25 templates quickly. For best results, use a text-based PDF rather than a scanned image.',
  },
];

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  example?: {
    before: string;
    after: string;
  };
}

export interface ResumeGuide {
  id: string;
  title: string;
  metaDescription: string;
  category: string;
  readTime: string;
  updatedDate: string;
  excerpt: string;
  recommendedTemplateId: string;
  recommendedTemplateName: string;
  sections: GuideSection[];
}

export const RESUME_GUIDES: ResumeGuide[] = [
  {
    id: 'resume-vs-cv-guide',
    title: 'Resume vs. CV: Which Format Should You Use?',
    metaDescription:
      'Compare resume vs. CV length, regional expectations, sections, and layout choices so you submit the right format for corporate, tech, academic, or global jobs.',
    category: 'Career Fundamentals',
    readTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Understand the practical differences between a targeted 1–2 page resume and a detailed curriculum vitae across the US, UK, Europe, and India.',
    recommendedTemplateId: 'academic-folio',
    recommendedTemplateName: 'Academic Folio',
    sections: [
      {
        heading: 'Core Difference in Purpose and Length',
        paragraphs: [
          'A resume is a concise marketing brief focused on the exact role you want next. Recruiters typically scan it in under 10 seconds, so prioritizing recent outcomes over exhaustive history keeps your strongest signal above the fold.',
          'A Curriculum Vitae (CV) documents your complete academic and professional trajectory. It expands naturally across multiple pages to include publications, peer-reviewed research, teaching loads, grants, licenses, and keynote talks.',
        ],
      },
      {
        heading: 'Regional Naming Expectations',
        paragraphs: [
          'Hiring norms vary by country, so follow local standards when applying internationally:',
        ],
        bullets: [
          'United States & Canada: Use a 1–2 page resume for industry jobs; reserve a CV strictly for academia, research, and medicine.',
          'United Kingdom, Europe & Australia: The word "CV" refers to a standard 2-page job resume unless applying to academic fellowships.',
          'India: Corporate and IT employers accept both terms interchangeably. Campus and PSU applications often favor a clear academic table and declaration section.',
        ],
      },
      {
        heading: 'When to Switch Between Formats',
        paragraphs: [
          'If you are applying to a product, software, sales, or operations position, select a crisp targeted layout like Corporate Ledger or ATS Precision. If you are submitting to a university faculty board, PhD committee, or clinical residency, switch to Academic Folio or Clinical Care so publications and credentials lead.',
        ],
      },
    ],
  },
  {
    id: 'ats-friendly-ai-screening-guide',
    title: 'How to Write an ATS-Friendly Resume That Passes AI Screening',
    metaDescription:
      'Learn how modern ATS parsers and AI resume screeners evaluate formatting, headings, keywords, and PDF layout so your application reaches human recruiters.',
    category: 'ATS & AI Optimization',
    readTime: '6 min read',
    updatedDate: 'December 2026',
    excerpt:
      'A practical breakdown of how recruitment software parses A4 PDFs, matches keywords accurately, and flags common layout traps.',
    recommendedTemplateId: 'ats-precision',
    recommendedTemplateName: 'ATS Precision',
    sections: [
      {
        heading: 'How Parsing Actually Works',
        paragraphs: [
          'Applicant Tracking Systems extract raw text top-to-bottom and map it into structured database fields: contact details, work history entries, education credentials, and skill tags. AI ranking models then evaluate how strongly your background aligns with the role’s must-have requirements.',
          'If decorative graphics, icons replacing words, or unpredictable multi-column text boxes break the reading order, even qualified candidates can appear incomplete inside recruiter dashboards.',
        ],
      },
      {
        heading: 'Five Formatting Rules That Protect Parsing Accuracy',
        paragraphs: ['Apply these baseline standards before submitting to any online job portal:'],
        bullets: [
          'Use conventional section titles: "Work Experience", "Education", "Skills", "Projects", and "Certifications".',
          'Write consistent dates with month and year (for example, "Mar 2023 – Present").',
          'Keep contact links as real selectable text inside the body, not locked inside image banners.',
          'Use crisp standard bullet discs rather than unusual Unicode arrows or emoji symbols.',
          'Choose a clean single-column or linearly structured template when applying to high-volume enterprise portals.',
        ],
      },
      {
        heading: 'Natural Keyword Alignment vs. Stuffing',
        paragraphs: [
          'Pull the top 8–12 skills and tools listed in the job description. Confirm each term you genuinely know appears inside a real experience bullet or your grouped Skills section. Avoid pasting hidden keyword lists—modern AI screening tools evaluate context and penalize unsubstantiated repetition.',
        ],
      },
    ],
  },
  {
    id: 'ai-bullet-points-guide',
    title: 'How to Use AI Tools to Improve Resume Bullets Without Sounding Generic',
    metaDescription:
      'Turn passive job duties into sharp, human-sounding resume achievements using AI responsibly—with concrete before-and-after examples.',
    category: 'Writing & Strategy',
    readTime: '4 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Practical editing rules to replace robotic AI buzzwords with grounded verbs, technical tools, and verifiable impact.',
    recommendedTemplateId: 'modern-indigo',
    recommendedTemplateName: 'Modern Horizon',
    sections: [
      {
        heading: 'Why Generic AI Drafts Fall Flat',
        paragraphs: [
          'When people ask an AI assistant to "write my resume," the output often relies on identical clichés: "dynamic professional," "orchestrated seamless synergy," and "drove transformational results." Hiring managers read dozens of those summaries every day and immediately tune them out.',
        ],
      },
      {
        heading: 'Before and After: Grounding Bullets in Evidence',
        paragraphs: [
          'Feed real facts—what you built, which tools you used, and what measurably changed—and trim any adjectives that do not add proof.',
        ],
        example: {
          before: 'Spearheaded cutting-edge frontend initiatives to synergize cross-functional teams and drive optimal user experiences.',
          after: 'Rebuilt analytics dashboard in React 19 and TypeScript, reducing p95 load latency from 2.8s to 0.7s and cutting UI support tickets by 34%.',
        },
      },
      {
        heading: 'A Simple Three-Part Formula',
        paragraphs: ['Check every bullet in your Work Experience section against this structure:'],
        bullets: [
          'Action verb: Built, Reduced, Automated, Audited, Designed, Negotiated, Launched.',
          'Specific scope: Name the product, tool, team size, or process you actually handled.',
          'Concrete outcome: Time saved, defect reduction, adoption count, latency drop, or revenue protected.',
        ],
      },
    ],
  },
  {
    id: 'a4-fresher-indian-cv-checklist',
    title: 'A4 Formatting Checklist for Freshers, Students & Indian Job Resumes',
    metaDescription:
      'Complete A4 layout checklist covering margins, CGPA tables, internships, projects, photos, and declarations for students, freshers, and Indian corporate roles.',
    category: 'Regional & Career Stage',
    readTime: '5 min read',
    updatedDate: 'December 2026',
    excerpt:
      'Make sure your first resume or campus placement CV fills one crisp A4 sheet cleanly with strong academic and project hierarchy.',
    recommendedTemplateId: 'indian-biodata',
    recommendedTemplateName: 'Bharat Standard',
    sections: [
      {
        heading: 'Prioritize Proof of Potential',
        paragraphs: [
          'Without years of full-time roles, your Education, Internships, Academic Projects, and Technical Skills carry the most weight. Place them directly beneath a concise 2-sentence career objective tailored to the role you are targeting.',
        ],
      },
      {
        heading: 'Pre-Export A4 Quality Checklist',
        paragraphs: ['Run through these six checks right before clicking Download PDF:'],
        bullets: [
          'Confirm paper size is A4 (210 × 297 mm) with balanced margins between 28 px and 40 px.',
          'Keep font sizes readable: 9.5–10.5 pt body copy with clear visual separation on section headings.',
          'Include exact degree titles, institution names, passing years, and CGPA or percentage scores.',
          'Test that email, LinkedIn, and GitHub/portfolio URLs are spelled correctly and clickable in the exported PDF.',
          'For Indian campus or corporate roles requiring a formal finish, add Languages Known and a concise Declaration line.',
          'Save a copy of your resume as JSON in Drafts & Files so you can update it effortlessly next semester.',
        ],
      },
    ],
  },
];
