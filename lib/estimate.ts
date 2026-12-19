/** Shared option lists for the estimator, visualizer and estimate form. */
export const estimateServices = [
  "Complete landscape transformation",
  "Pavers",
  "Concrete",
  "Artificial turf",
  "Natural sod",
  "Decorative rock",
  "Retaining walls",
  "Outdoor kitchen",
  "Pergola",
  "Fire pit",
  "Water feature",
  "Irrigation",
  "Lawn maintenance",
  "Outdoor lighting",
  "Planting",
  "Other",
] as const;

export const projectSizes = [
  "Under 500 sq ft",
  "500–1,000 sq ft",
  "1,000–2,500 sq ft",
  "2,500–5,000 sq ft",
  "Over 5,000 sq ft",
  "Custom dimensions",
  "Not sure",
] as const;

export const budgets = [
  "Under $2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000–$25,000",
  "$25,000–$50,000",
  "$50,000+",
  "Not sure",
] as const;

export const ESTIMATE_DISCLAIMER =
  "Project estimates are preliminary and subject to property conditions, material selections, labor requirements and an on-site consultation. Final pricing will be provided by Apex Landscaping LLC.";

export const PLAN_KEY = "apex-plan";

export type SavedPlan = {
  source: "estimator" | "visualizer";
  propertyType?: string;
  services?: string[];
  size?: string;
  budget?: string;
  summary: string;
};

export const MAX_FILES = 10;
export const MAX_TOTAL_BYTES = 4_000_000; // keep under Vercel's 4.5 MB request limit
export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];
