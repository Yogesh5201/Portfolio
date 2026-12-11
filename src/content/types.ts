/**
 * ============================================================================
 *  CONTENT TYPES — single typed contract across portfolio sections, archive,
 *  interactive dossier/resume, command palette, and technical arsenal.
 * ============================================================================
 */

export type IconName =
  | "github"
  | "linkedin"
  | "leetcode"
  | "mail"
  | "x"
  | "external"
  | "arrow-right"
  | "arrow-up-right"
  | "code"
  | "sparkles"
  | "server"
  | "database"
  | "layers"
  | "cpu"
  | "terminal"
  | "wrench"
  | "trophy"
  | "certificate"
  | "download"
  | "map-pin"
  | "check"
  | "search"
  | "chevron-down"
  | "monitor"
  | "link"
  | "copy"
  | "printer"
  | "filter"
  | "activity"
  | "shield"
  | "smartphone"
  | "globe"
  | "box"
  | "file-text"
  | "compass";

export type Availability = "open" | "selective" | "unavailable";

export interface SiteConfig {
  name: string;
  initials: string;
  role: string;
  headline: string;
  subheadline: string;
  location: string;
  timezone: string;
  email: string;
  url: string;
  availability: {
    status: Availability;
    label: string;
  };
  resumeUrl?: string;
  seo: {
    title: string;
    description: string;
    ogImage: string;
    keywords: string[];
  };
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
  handle?: string;
}

export interface Stat {
  label: string;
  value: string;
  hint?: string;
}

export type ProjectStatus = "live" | "completed" | "in-progress" | "prototype" | "archived";

export type ProjectTier = "flagship" | "featured" | "archive";

export type ProjectCategory =
  | "Full Stack"
  | "AI/ML"
  | "Android"
  | "Developer Tools"
  | "Automation"
  | "Healthcare"
  | "Experimental";

export interface ProjectLink {
  label: string;
  href: string;
  icon: IconName;
}

export interface ProjectArchitectureLayer {
  layer: string;
  component: string;
  detail: string;
}

export interface ProjectArchitecture {
  /** Ordered data/execution flow stages verified from codebase */
  pipeline: string[];
  /** Verified system layers/modules from repository */
  layers: ProjectArchitectureLayer[];
  /** Concrete engineering decisions observed in source/docs */
  decisions: string[];
  /** Observed test/verification status without fabricating numbers */
  verification?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description?: string;
  /** Concise engineering problem statement this product solves */
  problemSolved?: string;
  /** Specific architecture, code, and system work Yogesh delivered */
  contribution?: string;
  /** Verified screenshots or brand assets staged under /public/projects/ */
  images?: ProjectImage[];
  tier: ProjectTier;
  primaryCategory: ProjectCategory;
  categories: ProjectCategory[];
  domainLabel: string;
  role?: string;
  stack: string[];
  highlights: string[];
  architecture?: ProjectArchitecture;
  links?: ProjectLink[];
  status: ProjectStatus;
  period: string;
  weight?: number;
  featured?: boolean;
  /** Visual accent token specific to flagship/featured storytelling */
  accentTone?: "lime" | "blue" | "violet";
}

export interface SkillCategory {
  id: string;
  code: string;
  label: string;
  summary: string;
  icon: IconName;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  kind: "venture" | "leadership" | "role";
  location?: string;
  start: string;
  end?: string;
  summary: string;
  highlights: string[];
  stack?: string[];
  url?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  start: string;
  end?: string;
  location?: string;
  score?: string;
  coursework?: string[];
  highlights?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  description?: string;
}

export interface Talk {
  id: string;
  title: string;
  event: string;
  date?: string;
  location?: string;
  url?: string;
}

export interface Hackathon {
  id: string;
  name: string;
  result?: string;
  project?: string;
  date?: string;
  url?: string;
}

export interface OpenSourceContribution {
  id: string;
  project: string;
  description: string;
  url: string;
  role?: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  venue?: string;
  authors?: string[];
  date?: string;
  url?: string;
  summary?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title?: string;
  organization?: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description?: string;
  kind: "education" | "project" | "achievement" | "work" | "milestone";
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTimeMinutes: number;
  tags: string[];
  draft?: boolean;
  body: PostBlock[];
}

export type PostBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; language?: string; code: string }
  | { type: "list"; items: string[] };
