export interface ProfileSettings {
  id: number;
  full_name: string;
  subtitle: string;
  eyebrow: string;
  professional_title: string;
  intro: string;
  supporting_statement: string;
  portrait_url: string;
  cv_url: string;
  cv_filename: string;
  contact_email: string;
  location: string;
  updated_at: string;
}

export interface SiteSettings {
  id: number;
  site_title: string;
  site_description: string;
  og_image_url: string;
  copyright_holder: string;
  smtp_host: string;
  smtp_port: string;
  smtp_user: string;
  smtp_from: string;
  robots_txt: string;
  updated_at: string;
}

export interface StatItem {
  id: number;
  label: string;
  value_text: string;
  sort_order: number;
  is_visible: number;
}

export interface ServiceItem {
  id: number;
  number_label: string;
  title: string;
  description: string;
  icon_name: string;
  link_url: string;
  sort_order: number;
  is_published: number;
}

export interface ProjectItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  short_description: string;
  full_description: string;
  thumbnail_url: string;
  technologies: string;
  completion_date: string;
  live_url: string;
  source_url: string;
  is_featured: number;
  is_published: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ExperienceItem {
  id: number;
  position_title: string;
  organization: string;
  start_date: string;
  end_date: string;
  description: string;
  skills_used: string;
  logo_url: string;
  sort_order: number;
}

export interface EducationItem {
  id: number;
  institution: string;
  qualification: string;
  start_year: string;
  completion_year: string;
  description: string;
  logo_url: string;
  sort_order: number;
}

export interface SkillItem {
  id: number;
  name: string;
  category: string;
  icon_name: string;
  percentage: number;
  sort_order: number;
  is_visible: number;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  post_count?: number;
}

export type BlogStatus = 'draft' | 'published' | 'archived' | 'scheduled';

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  featured_image_url: string;
  author_name: string;
  category_id: number | null;
  category_name?: string | null;
  category_slug?: string | null;
  status: BlogStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export type MessageStatus = 'unread' | 'read' | 'replied' | 'archived';

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
  ip_address: string;
  created_at: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
  icon_name: string;
  sort_order: number;
  is_visible: number;
}

export interface MediaAsset {
  id: number;
  filename: string;
  original_name: string;
  mime_type: string;
  size_bytes: number;
  url: string;
  alt_text: string;
  kind: 'image' | 'cv';
  created_at: string;
}

export interface PublicPortfolioData {
  profile: ProfileSettings;
  site: Omit<SiteSettings, 'smtp_host' | 'smtp_port' | 'smtp_user' | 'smtp_from'>;
  stats: StatItem[];
  services: ServiceItem[];
  featuredProjects: ProjectItem[];
  experiences: ExperienceItem[];
  educations: EducationItem[];
  skills: SkillItem[];
  latestPosts: BlogPost[];
  categories: BlogCategory[];
  archives: Array<{ month_key: string; label: string; count: number }>;
  socialLinks: SocialLink[];
}
