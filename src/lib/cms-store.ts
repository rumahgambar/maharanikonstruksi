import fs from "node:fs";
import path from "node:path";
import {
  BLOG_POSTS,
  CERTIFICATIONS,
  COMPANY_INFO,
  EQUIPMENT_LIST,
  PROJECTS,
  SERVICES,
  TEAM_MEMBERS,
  TESTIMONIALS,
} from "./data";
import type {
  BlogPost,
  Certification,
  EquipmentItem,
  Project,
  Service,
  TeamMember,
  Testimonial,
} from "./types";

export type CompanyInfo = typeof COMPANY_INFO;

export interface CmsData {
  companyInfo: CompanyInfo;
  projects: Project[];
  services: Service[];
  teamMembers: TeamMember[];
  certifications: Certification[];
  equipment: EquipmentItem[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
}

export type CmsSectionKey = keyof CmsData;

export const CMS_SECTION_KEYS: CmsSectionKey[] = [
  "companyInfo",
  "projects",
  "services",
  "teamMembers",
  "certifications",
  "equipment",
  "testimonials",
  "blogPosts",
];

const DATA_DIR = path.join(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "cms-data.json");

export function getDefaultCmsData(): CmsData {
  return {
    companyInfo: { ...COMPANY_INFO },
    projects: [...PROJECTS],
    services: [...SERVICES],
    teamMembers: [...TEAM_MEMBERS],
    certifications: [...CERTIFICATIONS],
    equipment: [...EQUIPMENT_LIST],
    testimonials: [...TESTIMONIALS],
    blogPosts: [...BLOG_POSTS],
  };
}

export function getCmsData(): CmsData {
  const defaults = getDefaultCmsData();
  try {
    if (!fs.existsSync(CMS_FILE)) {
      return defaults;
    }
    const raw = fs.readFileSync(CMS_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<CmsData>;
    return {
      companyInfo: parsed.companyInfo
        ? { ...defaults.companyInfo, ...parsed.companyInfo }
        : defaults.companyInfo,
      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : defaults.projects,
      services: Array.isArray(parsed.services)
        ? parsed.services
        : defaults.services,
      teamMembers: Array.isArray(parsed.teamMembers)
        ? parsed.teamMembers
        : defaults.teamMembers,
      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : defaults.certifications,
      equipment: Array.isArray(parsed.equipment)
        ? parsed.equipment
        : defaults.equipment,
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : defaults.testimonials,
      blogPosts: Array.isArray(parsed.blogPosts)
        ? parsed.blogPosts
        : defaults.blogPosts,
    };
  } catch {
    return defaults;
  }
}

export function saveCmsSection<K extends CmsSectionKey>(
  section: K,
  value: CmsData[K]
): CmsData {
  const current = getCmsData();
  const next: CmsData = {
    ...current,
    [section]: value,
  };
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(CMS_FILE, JSON.stringify(next, null, 2), "utf-8");
  return next;
}
