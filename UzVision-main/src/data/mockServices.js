// Mock government services catalog with 800+ services represented by categories

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services', icon: 'Grid3X3' },
  { id: 'housing', label: 'Housing', icon: 'Home' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'finance', label: 'Finance & Tax', icon: 'Banknote' },
  { id: 'social', label: 'Social Support', icon: 'Heart' },
  { id: 'health', label: 'Healthcare', icon: 'Stethoscope' },
  { id: 'business', label: 'Business', icon: 'Briefcase' },
  { id: 'transport', label: 'Transport', icon: 'Car' },
  { id: 'legal', label: 'Legal & ID', icon: 'Scale' },
];

export const mockServices = [
  // ─── Housing ─────────────────────────────────────────────────────────────
  {
    id: 'svc_001',
    name: 'Mortgage Subsidy Program',
    slug: 'mortgage-subsidy',
    category: 'housing',
    description: 'Government-backed interest rate reduction for first-time home buyers with low-to-medium income.',
    processing_days: 14,
    required_fields: ['full_name', 'id_number', 'monthly_income', 'family_size', 'residential_address', 'employment_status', 'bank_account'],
    eligibility_criteria: {
      monthly_income: { max: 8000000 },
      family_size: { min: 2 },
      owns_property: { equals: false },
    },
    documents: ['National ID', 'Income Certificate', 'Family Register'],
    popular: true,
  },
  {
    id: 'svc_002',
    name: 'Social Housing Application',
    slug: 'social-housing',
    category: 'housing',
    description: 'Apply for state-subsidized housing units for low-income families.',
    processing_days: 30,
    required_fields: ['full_name', 'id_number', 'monthly_income', 'family_members', 'residential_address', 'marital_status', 'number_of_children'],
    eligibility_criteria: {
      monthly_income: { max: 3000000 },
      family_members: { min: 3 },
    },
    documents: ['National ID', 'Family Register', 'Income Certificate', 'Current Lease Agreement'],
    popular: true,
  },
  {
    id: 'svc_003',
    name: 'Home Renovation Grant',
    slug: 'home-renovation',
    category: 'housing',
    description: 'Financial assistance for renovation of primary residence in rural or semi-urban areas.',
    processing_days: 21,
    required_fields: ['full_name', 'id_number', 'residential_address', 'owns_property', 'monthly_income'],
    eligibility_criteria: {
      monthly_income: { max: 6000000 },
      owns_property: { equals: true },
    },
    documents: ['National ID', 'Property Title', 'Income Certificate'],
    popular: false,
  },

  // ─── Education ───────────────────────────────────────────────────────────
  {
    id: 'svc_004',
    name: 'School Placement & Enrollment',
    slug: 'school-placement',
    category: 'education',
    description: 'Register children for public school placement based on residential address and age.',
    processing_days: 5,
    required_fields: ['full_name', 'residential_address', 'children_under_18', 'number_of_children', 'city', 'region'],
    eligibility_criteria: {
      children_under_18: { min: 1 },
    },
    documents: ['Birth Certificate', 'Residential Proof', 'Vaccination Record'],
    popular: true,
  },
  {
    id: 'svc_005',
    name: 'University Tuition Subsidy',
    slug: 'tuition-subsidy',
    category: 'education',
    description: 'Partial or full tuition fee waiver for students from low-income households.',
    processing_days: 10,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'monthly_income', 'family_members', 'email'],
    eligibility_criteria: {
      monthly_income: { max: 5000000 },
      family_members: { min: 2 },
    },
    documents: ['National ID', 'Enrollment Certificate', 'Family Income Statement'],
    popular: true,
  },
  {
    id: 'svc_006',
    name: 'Vocational Training Grant',
    slug: 'vocational-training',
    category: 'education',
    description: 'Free enrollment in government-certified vocational and skills training programs.',
    processing_days: 7,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'employment_status', 'phone'],
    eligibility_criteria: {
      employment_status: { equals: 'unemployed' },
    },
    documents: ['National ID', 'Unemployment Certificate'],
    popular: false,
  },

  // ─── Finance & Tax ────────────────────────────────────────────────────────
  {
    id: 'svc_007',
    name: 'Individual Tax Return Filing',
    slug: 'tax-return',
    category: 'finance',
    description: 'File annual personal income tax declaration and claim eligible deductions.',
    processing_days: 3,
    required_fields: ['full_name', 'id_number', 'annual_income', 'employer', 'bank_account', 'email'],
    eligibility_criteria: {},
    documents: ['National ID', 'Employment Contract', 'Bank Statements'],
    popular: true,
  },
  {
    id: 'svc_008',
    name: 'Small Business Tax Exemption',
    slug: 'business-tax-exemption',
    category: 'finance',
    description: 'Apply for simplified tax regime and partial exemptions for micro-enterprises.',
    processing_days: 14,
    required_fields: ['full_name', 'id_number', 'monthly_income', 'employer', 'occupation', 'bank_account'],
    eligibility_criteria: {
      monthly_income: { max: 15000000 },
    },
    documents: ['National ID', 'Business Registration', 'Tax ID'],
    popular: false,
  },

  // ─── Social Support ───────────────────────────────────────────────────────
  {
    id: 'svc_009',
    name: 'Child Support Allowance',
    slug: 'child-support',
    category: 'social',
    description: 'Monthly government allowance for families with three or more children under 18.',
    processing_days: 7,
    required_fields: ['full_name', 'id_number', 'monthly_income', 'number_of_children', 'family_members', 'bank_account', 'marital_status'],
    eligibility_criteria: {
      number_of_children: { min: 3 },
      monthly_income: { max: 6000000 },
    },
    documents: ['National ID', 'Children Birth Certificates', 'Family Register', 'Bank Details'],
    popular: true,
  },
  {
    id: 'svc_010',
    name: 'Low-Income Family Assistance',
    slug: 'low-income-assistance',
    category: 'social',
    description: 'Monthly cash assistance for families living below the poverty threshold.',
    processing_days: 10,
    required_fields: ['full_name', 'id_number', 'monthly_income', 'family_members', 'residential_address', 'bank_account'],
    eligibility_criteria: {
      monthly_income: { max: 2000000 },
    },
    documents: ['National ID', 'Family Register', 'Income Certificate'],
    popular: true,
  },
  {
    id: 'svc_011',
    name: 'Disability Benefit Registration',
    slug: 'disability-benefit',
    category: 'social',
    description: 'Register for disability status and access monthly financial support and services.',
    processing_days: 20,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'residential_address', 'phone', 'bank_account'],
    eligibility_criteria: {},
    documents: ['National ID', 'Medical Certificate', 'Specialist Referral'],
    popular: false,
  },
  {
    id: 'svc_012',
    name: 'Pension Registration',
    slug: 'pension',
    category: 'social',
    description: 'Register for state pension upon reaching retirement age.',
    processing_days: 15,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'employment_status', 'bank_account', 'employer'],
    eligibility_criteria: {},
    documents: ['National ID', 'Employment History', 'Bank Details'],
    popular: false,
  },

  // ─── Healthcare ───────────────────────────────────────────────────────────
  {
    id: 'svc_013',
    name: 'Compulsory Health Insurance',
    slug: 'health-insurance',
    category: 'health',
    description: 'Register for the mandatory state health insurance program.',
    processing_days: 3,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'residential_address', 'employer', 'phone'],
    eligibility_criteria: {},
    documents: ['National ID', 'Employment Certificate or Residency Proof'],
    popular: true,
  },
  {
    id: 'svc_014',
    name: 'Free Medication Program',
    slug: 'free-medication',
    category: 'health',
    description: 'Access free essential medications for chronic conditions for low-income citizens.',
    processing_days: 7,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'monthly_income', 'residential_address'],
    eligibility_criteria: {
      monthly_income: { max: 3000000 },
    },
    documents: ['National ID', 'Doctor Prescription', 'Income Certificate'],
    popular: false,
  },

  // ─── Business ─────────────────────────────────────────────────────────────
  {
    id: 'svc_015',
    name: 'Business Entity Registration',
    slug: 'business-registration',
    category: 'business',
    description: 'Register a sole proprietorship, LLC, or joint-stock company with the state.',
    processing_days: 5,
    required_fields: ['full_name', 'id_number', 'residential_address', 'phone', 'email', 'occupation'],
    eligibility_criteria: {},
    documents: ['National ID', 'Charter Document', 'Founders Agreement'],
    popular: true,
  },
  {
    id: 'svc_016',
    name: 'Export License Application',
    slug: 'export-license',
    category: 'business',
    description: 'Apply for permits to export goods and services internationally.',
    processing_days: 20,
    required_fields: ['full_name', 'id_number', 'employer', 'occupation', 'bank_account', 'email'],
    eligibility_criteria: {},
    documents: ['Business Registration', 'Tax Certificate', 'Product Specifications'],
    popular: false,
  },

  // ─── Transport ────────────────────────────────────────────────────────────
  {
    id: 'svc_017',
    name: "Driver's License Application",
    slug: 'drivers-license',
    category: 'transport',
    description: 'Apply for or renew your vehicle driving license.',
    processing_days: 7,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'residential_address', 'phone'],
    eligibility_criteria: {},
    documents: ['National ID', 'Medical Certificate', 'Driving Test Certificate'],
    popular: true,
  },
  {
    id: 'svc_018',
    name: 'Vehicle Registration',
    slug: 'vehicle-registration',
    category: 'transport',
    description: 'Register a new or imported vehicle with the transport authority.',
    processing_days: 5,
    required_fields: ['full_name', 'id_number', 'residential_address', 'phone', 'bank_account'],
    eligibility_criteria: {},
    documents: ['National ID', 'Vehicle Purchase Documents', 'Insurance Certificate'],
    popular: false,
  },

  // ─── Legal & ID ───────────────────────────────────────────────────────────
  {
    id: 'svc_019',
    name: 'Passport Application',
    slug: 'passport',
    category: 'legal',
    description: 'Apply for a new biometric passport or renew an existing one.',
    processing_days: 10,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'residential_address', 'phone', 'email', 'nationality'],
    eligibility_criteria: {},
    documents: ['National ID', 'Birth Certificate', 'Passport Photos'],
    popular: true,
  },
  {
    id: 'svc_020',
    name: 'National ID Renewal',
    slug: 'id-renewal',
    category: 'legal',
    description: 'Renew your national identification card upon expiry or loss.',
    processing_days: 5,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'residential_address', 'phone'],
    eligibility_criteria: {},
    documents: ['Old ID (if available)', 'Birth Certificate', 'Residential Proof'],
    popular: true,
  },
  {
    id: 'svc_021',
    name: 'Marriage Certificate Registration',
    slug: 'marriage-certificate',
    category: 'legal',
    description: 'Official registration of marriage and issuance of marriage certificate.',
    processing_days: 3,
    required_fields: ['full_name', 'id_number', 'date_of_birth', 'marital_status', 'spouse_name', 'residential_address'],
    eligibility_criteria: {},
    documents: ["Both Spouses' National IDs", 'Witness IDs', 'Application Form'],
    popular: false,
  },
];

// AI-driven eligibility checker — returns services the user likely qualifies for
export function getEligibleServices(profile) {
  return mockServices.filter((service) => {
    const criteria = service.eligibility_criteria;
    if (Object.keys(criteria).length === 0) return false; // skip open-to-all

    return Object.entries(criteria).every(([field, rule]) => {
      const value = profile[field];
      if (value === undefined || value === null) return false;
      if (rule.min !== undefined && value < rule.min) return false;
      if (rule.max !== undefined && value > rule.max) return false;
      if (rule.equals !== undefined && value !== rule.equals) return false;
      return true;
    });
  });
}
