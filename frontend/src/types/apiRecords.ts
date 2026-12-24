// JSON representations of the public and staff API responses.
import type { SeoMetadata as ISeoFields } from './seo';

interface BaseDocument extends Record<string, unknown> {
  id?: string;
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  total: number;
  totalPages: number;
  limit: number;
}

export interface IServiceStep {
  step: number;
  title: string;
  description: string;
}

export interface IServiceCaseStudy {
  title: string;
  description: string;
  link?: string;
}

export interface IServiceWhyChooseUs {
  title: string;
  description: string;
}

export interface IServiceStat {
  value: string;
  label: string;
  iconType: string;
  colorTheme: string;
}

export interface IServiceOffering {
  title: string;
  description: string;
  badges: string[];
  color: string;
  iconName: string;
}

export interface IServiceFaq {
  question: string;
  answer: string;
}

export interface IServiceCtaBlock {
  badge: string;
  headline: string;
  body: string;
  primaryButtonLabel: string;
  secondaryButtonLabel: string;
  secondaryButtonHref: string;
}

export interface IServiceSidebarBlock {
  summaryTitle: string;
  responseTimeTitle: string;
  responseTime: string;
  businessHoursTitle: string;
  businessHours: string;
  secureTitle: string;
  secureDescription: string;
  buttonLabel: string;
  directInquiriesTitle: string;
  directInquiriesBody: string;
  contactEmail: string;
}

export interface IServiceConsultationBlock {
  title: string;
  description: string;
  submitLabel: string;
  privacyText: string;
  successTitle: string;
  successMessage: string;
}

export interface IService extends BaseDocument, ISeoFields {
  name?: string;
  thumbnailImage?: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string; // maps to longDescription
  icon: string;
  coverImage?: string;
  coverImagePublicId?: string;
  features: string[];
  technologies: string[];
  benefits: string[];
  displayOrder: number; // maps to order
  status: 'draft' | 'active';

  // Rich CMS fields
  category: string;
  thumbnail: string;
  thumbnailPublicId?: string;
  overview: string;
  offerings: string[];
  process: IServiceStep[];
  caseStudies: IServiceCaseStudy[];
  cta: string;
  featured: boolean;
  industries: string[];
  whyChooseUs: IServiceWhyChooseUs[];
  stats: IServiceStat[];
  detailedOfferings: IServiceOffering[];
  dashboardImage?: string;
  dashboardImagePublicId?: string;
  faqs: IServiceFaq[];
  relatedServiceSlugs: string[];
  relatedIndustrySlugs: string[];
  heroBadge?: string;
  heroTagline?: string;
  ctaBlock?: IServiceCtaBlock;
  sidebar?: IServiceSidebarBlock;
  consultationForm?: IServiceConsultationBlock;
  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface IProjectStat {
  value: string;
  label: string;
  iconType: string;
  colorTheme: string;
}

export interface IProjectDetailedFeature {
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  color?: string;
}

export interface IProjectProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface IProjectCtaBlock {
  badge?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

export interface IProject extends BaseDocument, ISeoFields {
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  thumbnailPublicId?: string;
  category: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  date: string;
  client: string;
  role: string;
  longDescription: string;
  keyFeatures: string[];
  challenges: string[];
  gallery: string[];
  galleryPublicIds?: string[];
  tags: string[];
  status: 'Completed' | 'In Progress' | 'Coming Soon';
  serviceSlugs: string[];
  industry: string;
  updatedDate: string;
  displayOrder: number;

  stats: IProjectStat[];
  detailedFeatures: IProjectDetailedFeature[];
  process: IProjectProcessStep[];
  ctaBlock?: IProjectCtaBlock;

  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface IIndustryStep {
  step: number;
  title: string;
  description: string;
}

export interface IIndustryCaseStudy {
  title: string;
  description: string;
  link?: string;
  slug?: string;
}

export interface IIndustryFaq {
  question: string;
  answer: string;
}

export interface IIndustryWhyChooseUs {
  title: string;
  description: string;
}

export interface IIndustryStat {
  value: string;
  label: string;
  iconType: string;
  colorTheme: string;
}

export interface IIndustryOffering {
  title: string;
  description: string;
  badges: string[];
  color: string;
  iconName: string;
}

export interface IIndustry extends BaseDocument, ISeoFields {
  ctaLabel?: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  coverImage?: string;
  coverImagePublicId?: string;
  features: string[];
  technologies: string[];
  benefits: string[];
  displayOrder: number;
  status: 'draft' | 'active';

  // Rich CMS fields
  category: string;
  thumbnail: string;
  thumbnailPublicId?: string;
  overview: string;
  overviewQuote?: string;
  offerings: string[];
  process: IIndustryStep[];
  caseStudies: IIndustryCaseStudy[];
  cta: string;
  featured: boolean;
  industries: string[];
  whyChooseUs: IIndustryWhyChooseUs[];
  stats: IIndustryStat[];
  detailedOfferings: IIndustryOffering[];
  dashboardImage?: string;
  dashboardImagePublicId?: string;
  faqs: IIndustryFaq[];
  relatedIndustrySlugs: string[];
  heroBadge?: string;
  heroTagline?: string;
  ctaBlock?: {
    badge: string;
    headline: string;
    body: string;
    primaryButtonLabel: string;
    secondaryButtonLabel: string;
    secondaryButtonHref: string;
  };
  sidebar?: {
    summaryTitle: string;
    responseTimeTitle: string;
    responseTime: string;
    businessHoursTitle: string;
    businessHours: string;
    secureTitle: string;
    secureDescription: string;
    buttonLabel: string;
    directInquiriesTitle: string;
    directInquiriesBody: string;
    contactEmail: string;
  };
  consultationForm?: {
    title: string;
    description: string;
    submitLabel: string;
    privacyText: string;
    successTitle: string;
    successMessage: string;
  };

  // Audit and Soft Delete
  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface ISolutionChallenge {
  title: string;
  points: string[];
  impact: string;
}

export interface ISolutionOurSolution {
  overview: string;
  capabilities: string[];
}

export interface ISolutionFeature {
  title: string;
  description: string;
  icon: string;
}

export interface ISolutionHowItWorks {
  step: string;
  title: string;
  desc: string;
}

export interface ISolutionBenefits {
  roi: string;
  efficiency: string;
  scalability: string;
  security: string;
}

export interface ISolutionIndustry {
  name: string;
  slug: string;
}

export interface ISolutionMetric {
  label: string;
  value: string;
}

export interface ISolutionHeroFloatingCard {
  value: string;
  label: string;
  icon: string;
}

export interface ISolutionHeroStat {
  value: string;
  label: string;
  description: string;
  icon: string;
}

export interface ISolutionNavItem {
  id: string;
  label: string;
}

export interface ISolutionSectionCopy {
  backLinkText: string;
  overviewTitle: string;
  featuresTitle: string;
  featuresSubtitle: string;
  processTitle: string;
  processSubtitle: string;
  benefitsTitle: string;
  benefitsSubtitle: string;
  techStackTitle: string;
  techStackSubtitle: string;
  navItems: ISolutionNavItem[];
}

export interface ISolutionFAQ {
  q: string;
  a: string;
}

export interface ISolution extends BaseDocument, ISeoFields {
  desc?: string;
  title: string;
  slug: string;
  subtitle: string;
  icon: string;
  category: string;
  challenges: ISolutionChallenge;
  ourSolution: ISolutionOurSolution;
  features: ISolutionFeature[];
  howItWorks: ISolutionHowItWorks[];
  benefits: ISolutionBenefits;
  industries: ISolutionIndustry[];
  techStack: string[];
  metrics: ISolutionMetric[];
  faqs: ISolutionFAQ[];
  heroDescription?: string;
  heroBadge?: string;
  backLinkText?: string;
  dashboardImage?: string;
  dashboardImagePublicId?: string;
  heroFloatingCards?: ISolutionHeroFloatingCard[];
  heroStats?: ISolutionHeroStat[];
  sectionCopy?: ISolutionSectionCopy;
  relatedSolutionSlugs?: string[];
  status: 'draft' | 'active';
  displayOrder: number;
  featured: boolean;

  // Audit and Soft Delete
  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string;
  createdBy?: string;
  updatedBy?: string;
}

export type FAQCategory =
  | 'General'
  | 'Services'
  | 'Work'
  | 'Careers'
  | 'Contact'
  | 'AI'
  | 'Backend'
  | 'Frontend';

export type FAQPage =
  | 'home'
  | 'services'
  | 'work'
  | 'careers'
  | 'contact'
  | 'all';

export interface IFAQ extends BaseDocument {
  /** Unique human-readable identifier (mirrors the static `id` field) */
  faqId: string;
  question: string;
  answer: string;
  category: FAQCategory;
  /** Controls which page section this FAQ appears in */
  page: FAQPage;
  tags: string[];
  featured: boolean;
  /** Controls visibility on the public site */
  status: 'active' | 'inactive';
  displayOrder: number;
  seoTitle?: string;
  seoDescription?: string;

  // Audit and Soft Delete
  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string;
  createdBy?: string;
  updatedBy?: string;
}

export type ContactStatus = 'new' | 'in-progress' | 'resolved' | 'archived';

export interface IContact extends BaseDocument {
  name: string;
  email: string;
  phone: string;
  company?: string;
  serviceInterested: string;
  budget?: string;
  message: string;
  status: ContactStatus;
  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string;
  updatedBy?: string;
}

export type NewsletterStatus = 'subscribed' | 'unsubscribed';

export interface INewsletter extends BaseDocument {
  email: string;
  status: NewsletterStatus;
  source: 'footer' | 'blog_popup' | 'contact_form' | 'hero';
  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string;
  updatedBy?: string;
}

export interface IJobApplication extends BaseDocument {
  jobId: string | { title: string; _id: string };
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  yearsOfExperience: number;
  linkedin?: string;
  portfolio?: string;
  resumeUrl: string;
  resumePublicId?: string;
  resumeMimeType?: string;
  originalFileName?: string;
  coverLetter: string;
  whyJoinTechVistar?: string;
  status: import('../services/job.service').ApplicationStatus;
  isDeleted?: boolean;
  deletedAt?: string | null;
  deletedBy?: string;
  updatedBy?: string;
}

