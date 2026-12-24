/**
 * @file src/data/industry.adapter.ts
 * @description Adapts and decorates Industry documents for UI rendering matching the original data structure and verifying image bindings.
 */

import { 
  Heart, GraduationCap, Landmark, ShoppingCart, Factory, Home, Truck, Sprout, Utensils, Zap, LucideIcon 
} from 'lucide-react';
import cropHealth from '../assets/crop_health_analysis.png';
import { IMAGE_MAP } from "./services";
import { INDUSTRIES } from "./industries";
import { preferCmsImage } from "@/lib/mediaFallbacks";
import { seoFromApi } from "@/lib/seoResolve";
import type { IndustryCtaBlock, IndustrySidebarBlock, IndustryConsultationBlock } from "@/types/industriesCms";

const ICON_MAP: Record<string, LucideIcon> = {
  Heart,
  GraduationCap,
  Landmark,
  ShoppingCart,
  Factory,
  Home,
  Truck,
  Sprout,
  Utensils,
  Zap,
  // Fallbacks
  Shield: Heart,
  Brain: GraduationCap,
  Database: Landmark,
  Globe: ShoppingCart,
  Smartphone: ShoppingCart,
  Palette: Sprout,
  Cpu: Zap,
  Cloud: Zap,
  Workflow: Truck,
  Boxes: Factory,
  Briefcase: Landmark,
  Building: Landmark,
  Layers: Factory,
  Rocket: Sprout
};

const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop';

/**
 * Industries listing / featured cards.
 * Prefer CMS thumbnail; fall back to coverImage.
 * Soft Unsplash seeds yield to a Cloudinary cover upload.
 */
export function getIndustryCardImage(industry: {
  thumbnail?: string;
  coverImage?: string;
}): string {
  return preferCmsImage(industry.thumbnail, industry.coverImage, DEFAULT_HERO_IMAGE);
}

/**
 * Industry Detail hero — prefer CMS cover, fall back to thumbnail.
 */
export function getIndustryHeroImage(industry: {
  coverImage?: string;
  thumbnail?: string;
}): string {
  return preferCmsImage(industry.coverImage, industry.thumbnail, DEFAULT_HERO_IMAGE);
}

const COLOR_MAP: Record<string, string> = {
  healthcare: 'from-emerald-500 to-teal-600',
  education: 'from-blue-500 to-indigo-600',
  finance: 'from-f5-158 to-f5-158', 
  banking: 'from-indigo-500 to-cyan-600',
  retail: 'from-rose-500 to-red-600',
  'retail-ecommerce': 'from-rose-500 to-red-600',
  manufacturing: 'from-orange-500 to-amber-600',
  logistics: 'from-violet-500 to-purple-600',
  'real-estate': 'from-cyan-500 to-blue-600',
  travel: 'from-amber-500 to-orange-600',
  automobile: 'from-slate-500 to-zinc-600',
  saas: 'from-emerald-500 to-blue-600'
};

/**
 * Robust image key resolver conforming to Sprint 2 requirements.
 */
function resolveImage(value: string): string {
  if (value.split('?')[0] === 'https://images.unsplash.com/photo-1628102422497-6f9c69889a01') return cropHealth;
  if (!value) return "";
  
  // Absolute URLs (Cloudinary, etc.) do NOT map through IMAGE_MAP
  if (value.startsWith("http://") || value.startsWith("https://") || value.startsWith("/") || value.startsWith("data:")) {
    return value;
  }
  
  // 1. Try direct match in IMAGE_MAP
  if (IMAGE_MAP[value]) {
    return IMAGE_MAP[value];
  }
  
  // 2. Convert snake_case or kebab-case to camelCase
  // e.g. service_creative_design -> serviceCreativeDesign
  const camelized = value
    .replace(/_([a-z])/g, (_, g) => g.toUpperCase())
    .replace(/-([a-z])/g, (_, g) => g.toUpperCase());
    
  if (IMAGE_MAP[camelized]) {
    return IMAGE_MAP[camelized];
  }
  
  // 3. Fallback map for custom database seed names to exact import handles
  const legacyMap: Record<string, string> = {
    'service_webdevlopment': 'serviceWebDev',
    'mobile_phone_devloper': 'serviceMobileApp',
    'ui_ux_designer': 'serviceUiUx',
    'Ai_and_atomation': 'serviceAiAutomation',
    'Claud_Devops': 'serviceCloudDevops',
    'digital_marketing': 'serviceDigitalMarketing',
    'custom_software_devlopment': 'serviceCustomSoftware',
    'service_web_dev': 'serviceWebDev',
    'service_mobile_app': 'serviceMobileApp',
    'service_ui_ux': 'serviceUiUx',
    'service_ai_automation': 'serviceAiAutomation',
    'service_cloud_devops': 'serviceCloudDevops'
  };
  
  const mappedKey = legacyMap[value];
  if (mappedKey && IMAGE_MAP[mappedKey]) {
    return IMAGE_MAP[mappedKey];
  }
  
  // 4. Warning trigger for missing keys (dev only — avoid production console noise)
  if (import.meta.env.DEV) {
    console.warn(`[ImageAudit] Missing image mapping or reference key inside IMAGE_MAP: "${value}"`);
  }
  return value;
}

export function decorateIndustry(apiIndustry: import('@/types/apiRecords').IIndustry) {
  if (!apiIndustry || typeof apiIndustry !== 'object') {
    return null;
  }

  const slug = typeof apiIndustry.slug === 'string' ? apiIndustry.slug : '';
  const idStr = slug || apiIndustry.id || apiIndustry._id || '';
  const industriesColor = COLOR_MAP[idStr] || 'from-emerald-500 to-teal-600';
  
  // Resolve Lucide Icon component
  let resolvedIcon: LucideIcon = Heart;
  if (apiIndustry.icon && ICON_MAP[apiIndustry.icon]) {
    resolvedIcon = ICON_MAP[apiIndustry.icon];
  }

  // Find original static industry matching by slug for assets fallback
  const originalInd = slug ? INDUSTRIES.find(i => i.slug === slug) : undefined;

  // Preserve CMS fields separately. Do NOT copy seed hero into thumbnail when API thumbnail is empty —
  // that made listing cards prefer stale Unsplash seeds over a newly uploaded Cloudinary cover.
  const coverFromCms = resolveImage(String(apiIndustry.coverImage || '').trim());
  const thumbFromCms = resolveImage(String(apiIndustry.thumbnail || '').trim());
  const seedHero = originalInd?.heroImage || '';

  const coverImage = coverFromCms || '';
  const thumbnail = thumbFromCms || '';
  const dashboardImage = resolveImage(apiIndustry.dashboardImage || '');
  // heroImage is the last-resort public fallback chain (detail/listing helpers apply finer rules)
  const heroImage = coverImage || thumbnail || seedHero || DEFAULT_HERO_IMAGE;

  // Map challenges from whyChooseUs — only real CMS content, no placeholders
  const challenges = Array.isArray(apiIndustry.whyChooseUs)
    ? apiIndustry.whyChooseUs
        .filter((w) => w?.title?.trim() && w?.description?.trim())
        .map((w) => ({ title: String(w.title).trim(), description: String(w.description).trim() }))
    : [];

  const offeringStrings = [
    ...(Array.isArray(apiIndustry.offerings) ? apiIndustry.offerings : []),
    ...(Array.isArray(apiIndustry.features) ? apiIndustry.features : []),
  ]
    .filter((entry: unknown) => typeof entry === 'string' && entry.trim())
    .map((entry: string) => entry.trim());

  // Map solutions from detailedOfferings, then plain offerings/features strings
  const solutions = Array.isArray(apiIndustry.detailedOfferings) &&
    apiIndustry.detailedOfferings.some((d) => d?.title?.trim())
    ? apiIndustry.detailedOfferings
        .filter((d) => d?.title?.trim() && d?.description?.trim())
        .map((d) => ({ title: String(d.title).trim(), description: String(d.description).trim() }))
    : offeringStrings.map((title: string) => ({
        title,
        description: String(apiIndustry.shortDescription || '').trim(),
      }));

  // Map statistics — only entries with both value and label
  const statistics = Array.isArray(apiIndustry.stats)
    ? apiIndustry.stats
        .filter((s) => s?.value?.trim() && s?.label?.trim())
        .map((s) => ({
          value: String(s.value).trim(),
          label: String(s.label).trim(),
          description: '',
          iconType: String(s.iconType || 'rocket').trim(),
          colorTheme: String(s.colorTheme || 'green').trim(),
        }))
    : [];

  const process = Array.isArray(apiIndustry.process)
    ? apiIndustry.process
        .filter((p) => p?.title?.trim() && p?.description?.trim())
        .map((p, idx: number) => ({
          step: Number(p.step) || idx + 1,
          title: String(p.title).trim(),
          description: String(p.description).trim(),
        }))
    : [];

  const benefits = Array.isArray(apiIndustry.benefits)
    ? apiIndustry.benefits.filter((b) => typeof b === 'string' && b.trim()).map((b: string) => b.trim())
    : [];

  const detailedOfferings = Array.isArray(apiIndustry.detailedOfferings)
    ? apiIndustry.detailedOfferings
        .filter((d) => d?.title?.trim() && d?.description?.trim())
        .map((d) => ({
          title: String(d.title).trim(),
          description: String(d.description).trim(),
          badges: Array.isArray(d.badges) ? d.badges : [],
          color: String(d.color || 'green').trim(),
          iconName: String(d.iconName || 'sparkles').trim(),
        }))
    : [];

  const ctaLabel = String(apiIndustry.ctaLabel || apiIndustry.cta || 'Get in Touch').trim();
  const category = String(apiIndustry.category || '').trim();
  const heroBadge =
    (typeof apiIndustry.heroBadge === 'string' && apiIndustry.heroBadge.trim()) ||
    category ||
    undefined;
  const heroTagline =
    (typeof apiIndustry.heroTagline === 'string' && apiIndustry.heroTagline.trim()) ||
    (typeof apiIndustry.overviewQuote === 'string' && apiIndustry.overviewQuote.trim()) ||
    undefined;

  const ctaBlock: IndustryCtaBlock | undefined = apiIndustry.ctaBlock
    ? {
        badge: String(apiIndustry.ctaBlock.badge || '').trim(),
        headline: String(apiIndustry.ctaBlock.headline || '').trim(),
        body: String(apiIndustry.ctaBlock.body || apiIndustry.cta || '').trim(),
        primaryButtonLabel: String(apiIndustry.ctaBlock.primaryButtonLabel || ctaLabel).trim(),
        secondaryButtonLabel: String(apiIndustry.ctaBlock.secondaryButtonLabel || 'Contact Us').trim(),
        secondaryButtonHref: String(apiIndustry.ctaBlock.secondaryButtonHref || '/contact').trim(),
      }
    : undefined;

  const sidebar: Partial<IndustrySidebarBlock> | undefined = apiIndustry.sidebar || undefined;
  const consultationForm: Partial<IndustryConsultationBlock> | undefined =
    apiIndustry.consultationForm || undefined;

  // Map services slugs (relational mapping) — stored in industries[] field
  const servicesSlugs = Array.isArray(apiIndustry.industries) ? apiIndustry.industries : [];
  const relatedIndustrySlugs = Array.isArray(apiIndustry.relatedIndustrySlugs)
    ? apiIndustry.relatedIndustrySlugs.filter((s: unknown) => typeof s === 'string' && s.trim())
    : [];

  // Map case studies from caseStudies object array
  const caseStudiesSlugs = Array.isArray(apiIndustry.caseStudies)
    ? apiIndustry.caseStudies.map((c) => c.slug || c.title?.toLowerCase().replace(/\s+/g, '-')).filter(Boolean)
    : [];

  // Mapped dynamic FAQ
  const faqs = Array.isArray(apiIndustry.faqs) ? apiIndustry.faqs : [];

  return {
    id: idStr,
    slug,
    title: apiIndustry.title || 'Untitled Industry',
    shortDescription: apiIndustry.shortDescription || '',
    description: apiIndustry.fullDescription || apiIndustry.shortDescription || '',
    overview:
      typeof apiIndustry.overview === 'string' && apiIndustry.overview.trim()
        ? apiIndustry.overview.trim()
        : undefined,
    heroImage,
    coverImage,
    thumbnail,
    dashboardImage,
    icon: resolvedIcon,
    industriesColor,
    challenges,
    solutions,
    offerings: offeringStrings,
    services: servicesSlugs,
    relatedIndustrySlugs,
    technologies: Array.isArray(apiIndustry.technologies)
      ? apiIndustry.technologies
          .filter((tech: unknown) => typeof tech === 'string' && tech.trim())
          .map((tech: string) => tech.trim())
      : [],
    caseStudies: caseStudiesSlugs,
    faqs,
    statistics,
    featured: Boolean(apiIndustry.featured),
    overviewQuote: typeof apiIndustry.overviewQuote === 'string' ? apiIndustry.overviewQuote.trim() : '',
    category,
    heroBadge,
    heroTagline,
    ctaBlock,
    sidebar,
    consultationForm,
    benefits,
    process,
    detailedOfferings,
    cta: {
      title: ctaBlock?.headline || (typeof apiIndustry.overview === 'string' && apiIndustry.overview.trim()
        ? apiIndustry.overview.trim()
        : `Partner with TechVistar for ${apiIndustry.title || 'your industry'}`),
      subtitle: ctaBlock?.body || apiIndustry.shortDescription || '',
      buttonText: ctaBlock?.primaryButtonLabel || ctaLabel,
      buttonLink: '/contact',
    },
    ...seoFromApi(apiIndustry),
  };
}
