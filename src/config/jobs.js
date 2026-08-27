// ---------------------------------------------------------------------------
// jobs.js — UAE Deals Jobs Network configuration.
//
// The Jobs Network is a first-class vertical: job fields (32), employer
// workflow and job-focused communities. Job tiers (Popular / Growing /
// Featured / New) are ADMIN-CONTROLLED — they are never inferred or
// fabricated. A community only shows a tier badge after the admin sets it.
// ---------------------------------------------------------------------------

// 32 job fields, grouped so the UI can present them as a scannable grid.
export const jobFieldGroups = [
  {
    id: "technology",
    label: "Technology",
    description: "IT, software, AI, cybersecurity and design roles.",
    fields: ["technology-it", "software-dev", "ai-data", "cybersecurity", "design-creative"],
  },
  {
    id: "engineering-industrial",
    label: "Engineering & Industrial",
    description: "Engineering, construction, manufacturing, warehousing and skilled trades.",
    fields: ["engineering", "construction", "manufacturing", "warehouse", "skilled-trades", "security"],
  },
  {
    id: "healthcare",
    label: "Healthcare & Medical",
    description: "Clinical, medical and allied health roles.",
    fields: ["healthcare", "medical"],
  },
  {
    id: "business-office",
    label: "Business & Office",
    description: "Finance, HR, administration, customer service, legal and real estate roles.",
    fields: ["finance-accounting", "hr-recruitment", "administration", "customer-service", "legal", "real-estate"],
  },
  {
    id: "sales-marketing",
    label: "Sales & Marketing",
    description: "Sales, brand, growth and digital marketing roles.",
    fields: ["sales", "marketing", "digital-marketing"],
  },
  {
    id: "retail-hospitality",
    label: "Retail, Hospitality & Food",
    description: "Retail, hotels, restaurants and food service roles.",
    fields: ["retail", "hospitality", "restaurants"],
  },
  {
    id: "logistics-transport",
    label: "Logistics & Transport",
    description: "Drivers, delivery, logistics and aviation roles.",
    fields: ["drivers-delivery", "logistics", "aviation"],
  },
  {
    id: "education",
    label: "Education & Teaching",
    description: "Teaching, training and academic roles.",
    fields: ["education-teaching"],
  },
  {
    id: "career-styles",
    label: "Career Styles",
    description: "Part-time, remote and internship / graduate roles.",
    fields: ["part-time", "remote", "internship-graduate"],
  },
];

export const jobCategories = [
  { id: "technology-it", label: "Technology & IT", icon: "Cpu", group: "technology" },
  { id: "software-dev", label: "Software Development", icon: "Code2", group: "technology" },
  { id: "ai-data", label: "AI & Data", icon: "Brain", group: "technology" },
  { id: "cybersecurity", label: "Cybersecurity", icon: "ShieldCheck", group: "technology" },
  { id: "design-creative", label: "Design & Creative", icon: "PenTool", group: "technology" },
  { id: "engineering", label: "Engineering", icon: "Cog", group: "engineering-industrial" },
  { id: "construction", label: "Construction", icon: "HardHat", group: "engineering-industrial" },
  { id: "manufacturing", label: "Manufacturing", icon: "Factory", group: "engineering-industrial" },
  { id: "warehouse", label: "Warehouse", icon: "Boxes", group: "engineering-industrial" },
  { id: "skilled-trades", label: "Skilled Trades", icon: "Wrench", group: "engineering-industrial" },
  { id: "security", label: "Security", icon: "Lock", group: "engineering-industrial" },
  { id: "healthcare", label: "Healthcare", icon: "Stethoscope", group: "healthcare" },
  { id: "medical", label: "Medical", icon: "HeartPulse", group: "healthcare" },
  { id: "finance-accounting", label: "Finance & Accounting", icon: "Landmark", group: "business-office" },
  { id: "hr-recruitment", label: "HR & Recruitment", icon: "Users", group: "business-office" },
  { id: "administration", label: "Administration", icon: "ClipboardList", group: "business-office" },
  { id: "customer-service", label: "Customer Service", icon: "Headset", group: "business-office" },
  { id: "legal", label: "Legal", icon: "Scale", group: "business-office" },
  { id: "real-estate", label: "Real Estate", icon: "Building2", group: "business-office" },
  { id: "sales", label: "Sales", icon: "TrendingUp", group: "sales-marketing" },
  { id: "marketing", label: "Marketing", icon: "Megaphone", group: "sales-marketing" },
  { id: "digital-marketing", label: "Digital Marketing", icon: "MousePointerClick", group: "sales-marketing" },
  { id: "retail", label: "Retail", icon: "ShoppingBag", group: "retail-hospitality" },
  { id: "hospitality", label: "Hospitality", icon: "ConciergeBell", group: "retail-hospitality" },
  { id: "restaurants", label: "Restaurants", icon: "UtensilsCrossed", group: "retail-hospitality" },
  { id: "drivers-delivery", label: "Drivers & Delivery", icon: "Truck", group: "logistics-transport" },
  { id: "logistics", label: "Logistics", icon: "Package", group: "logistics-transport" },
  { id: "aviation", label: "Aviation", icon: "Plane", group: "logistics-transport" },
  { id: "education-teaching", label: "Education & Teaching", icon: "GraduationCap", group: "education" },
  { id: "part-time", label: "Part-Time", icon: "Clock", group: "career-styles" },
  { id: "remote", label: "Remote", icon: "Wifi", group: "career-styles" },
  { id: "internship-graduate", label: "Internship / Graduate", icon: "Sparkles", group: "career-styles" },
];

// Admin-controlled job tiers. A community shows a tier badge ONLY when the
// admin has explicitly set it — nothing here is inferred or fabricated.
export const jobTiers = [
  { id: "popular", label: "Popular" },
  { id: "growing", label: "Growing" },
  { id: "featured", label: "Featured" },
  { id: "new", label: "New" },
];

export const jobSeekerSteps = [
  { step: 1, title: "Choose your Emirate", text: "Pick where you want to work — Dubai, Abu Dhabi or any of the seven emirates." },
  { step: 2, title: "Choose your job field", text: "Select your field from the Jobs Network, e.g. Technology & IT or Logistics." },
  { step: 3, title: "Choose your community", text: "Join the dedicated job community for your emirate and field." },
  { step: 4, title: "Review & join", text: "Confirm your choice and connect through the community link." },
];

export const jobsConfig = {
  title: "UAE Jobs Network",
  subtitle:
    "Emirate-based job communities and career conversations across the UAE — from technology and engineering to logistics and retail.",
  seekerTitle: "For Job Seekers",
  seekerText:
    "Find the community that matches your emirate and job field. Choose an emirate, choose a field, review and join.",
  employerTitle: "For Employers",
  employerText:
    "Hiring in the UAE? Request employer access to post jobs in relevant communities. Access is granted only after admin review.",
  note: "Job communities are moderated by UAE Deals. Job posts and outcomes are never guaranteed — communities connect people, employers make their own hiring decisions.",
};

export function getJobCategory(id) {
  return jobCategories.find((c) => c.id === id);
}