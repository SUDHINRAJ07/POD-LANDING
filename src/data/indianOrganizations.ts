export interface OrganizationRecord {
  id: string;
  name: string;
  isCustomSaved?: boolean;
}

const CUSTOM_ORGS_STORAGE_KEY = 'pod_registered_organizations_v1';

const COMMON_COMPANY_NAMES: string[] = [
  'Gentize Innovation',
  'Gentize Innovations Pvt. Ltd.',
  'POD Suite Technologies',
  'Tata Consultancy Services (TCS)',
  'Infosys',
  'Wipro',
  'HCLTech',
  'Tech Mahindra',
  'Zoho Corporation',
  'Freshworks',
  'Cognizant',
  'Accenture',
  'Capgemini',
  'IBM India',
  'Microsoft India',
  'Google India',
  'Amazon India',
  'Oracle India',
  'SAP Labs India',
  'LTIMindtree',
  'Persistent Systems',
  'Mphasis',
  'Hexaware Technologies',
  'Paytm',
  'PhonePe',
  'Razorpay',
  'Zerodha',
  'CRED',
  'HDFC Bank',
  'ICICI Bank',
  'State Bank of India (SBI)',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Bajaj Finserv',
  'Flipkart',
  'Swiggy',
  'Zomato',
  'Nykaa',
  'Meesho',
  'Ola',
  'Reliance Industries',
  'Jio Platforms',
  'Bharti Airtel',
  'Larsen & Toubro (L&T)',
  'Tata Motors',
  'Tata Steel',
  'Mahindra & Mahindra',
  'ITC Limited',
  'Hindustan Unilever',
  'Asian Paints',
  'Titan Company',
  'TVS Motor Company',
  'Ashok Leyland',
  'Godrej Group',
  'Murugappa Group',
  'Adani Group',
  'Bosch India',
  'Siemens India',
  'Apollo Hospitals',
  'Sun Pharma',
  'Cipla',
  "Dr. Reddy's Laboratories",
  'upGrad',
  'Unacademy',
  'PhysicsWallah',
  'IIT Madras',
  'Anna University',
  'VIT University',
  'SRM Institute of Science & Technology',
  'Christ University',
  'Manipal Academy',
  'Amrita Vishwa Vidyapeetham',
  'Times Group',
  'The Hindu Group',
  'Sun TV Network',
  'Vikatan Group',
  'Notion Press',
  'Pothi.com',
  'Repro India',
  'Thomson Press',
  'Manipal Technologies',
  'Parksons Graphics',
  'Navneet Education',
  'S. Chand Publishing',
  'Penguin Random House India',
  'HarperCollins India',
  'Hachette India',
  'Rupa Publications',
  'Jaico Publishing House',
  'Arihant Publications',
  'Oswaal Books',
  'Taxmann Publications',
  'PHI Learning',
  'DC Books',
  'Bharathi Puthakalayam',
  'Kalachuvadu Publications',
  'Tulika Publishers',
  'Tara Books',
  'Sapna Book House',
  'BlueRose Publishers',
  'Leadstart Publishing',
  'Zorba Books',
  'Independent Publisher / Freelance',
];

export const REGISTERED_ORGANIZATIONS: OrganizationRecord[] = COMMON_COMPANY_NAMES.map(
  (name, idx) => ({
    id: `org-${idx + 1}`,
    name,
  })
);

export function loadSavedOrganizations(): OrganizationRecord[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_ORGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is OrganizationRecord =>
        Boolean(item && typeof item.name === 'string' && item.name.trim())
    );
  } catch {
    return [];
  }
}

export function getAllRegisteredOrganizations(): OrganizationRecord[] {
  const custom = loadSavedOrganizations();
  const seen = new Set(REGISTERED_ORGANIZATIONS.map((o) => o.name.toLowerCase()));
  const uniqueCustom = custom.filter((c) => {
    const key = c.name.trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return [...uniqueCustom, ...REGISTERED_ORGANIZATIONS];
}

export function saveRegisteredOrganization(name: string): void {
  const cleanName = name.trim();
  if (!cleanName) return;

  const existsInPreset = REGISTERED_ORGANIZATIONS.some(
    (o) => o.name.toLowerCase() === cleanName.toLowerCase()
  );
  if (existsInPreset) return;

  const current = loadSavedOrganizations();
  if (current.some((o) => o.name.toLowerCase() === cleanName.toLowerCase())) return;

  const newEntry: OrganizationRecord = {
    id: `org-saved-${Date.now()}`,
    name: cleanName,
    isCustomSaved: true,
  };
  const next: OrganizationRecord[] = [newEntry, ...current].slice(0, 40);

  try {
    window.localStorage.setItem(CUSTOM_ORGS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}
