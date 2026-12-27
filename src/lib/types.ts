export type ProjectCategory =
  | "gedung"
  | "jalan_jembatan"
  | "infrastruktur"
  | "renovasi";

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  client_name: string;
  location: string;
  year: number;
  contract_value: number;
  hide_value?: boolean;
  contract_number?: string;
  contract_date?: string;
  scale_label: string;
  status: "selesai" | "berjalan" | "tender";
  summary: string;
  specs: ProjectSpec[];
  image_url: string;
  before_image_url?: string;
  after_image_url?: string;
  duration_months: number;
  is_featured: boolean;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  category_code: string;
  short_description: string;
  full_description: string;
  deliverables: string[];
  sbu_code: string;
}

export interface TeamMember {
  id: string;
  full_name: string;
  position: string;
  department: string;
  certification_type: string;
  certification_no: string;
  experience_years: number;
  specialization: string;
}

export interface Certification {
  id: string;
  code: string;
  name: string;
  issuer: string;
  certificate_number: string;
  valid_until: string;
  category: "legalitas" | "sbu" | "iso" | "k3" | "bank";
  is_verified: boolean;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_role: string;
  company_name: string;
  project_name: string;
  quote: string;
  rating: number;
  project_year?: string;
  work_type?: string;
  source_note?: string;
  is_verified?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author_name: string;
  read_time_minutes: number;
  image_url: string;
  published_at: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  brand?: string;
  category: string;
  capacity: string;
  quantity: number;
  condition: string;
  ownership: string;
  year_acquired: number;
  image_url?: string;
}

export interface RfqInquiry {
  id: string;
  reference_code: string;
  full_name: string;
  company_name: string;
  email: string;
  phone: string;
  project_category: ProjectCategory | "konsultasi";
  location: string;
  estimated_budget: string;
  target_timeline: string;
  description: string;
  estimated_rab_value?: number;
  status: "baru" | "direview" | "penawaran_dikirim" | "menang" | "ditutup";
  created_at: string;
}

export interface PdfLead {
  id: string;
  full_name: string;
  company_name: string;
  email: string;
  phone: string;
  purpose: "tender" | "vendor_list" | "penawaran_langsung" | "referensi";
  downloaded_at: string;
}
