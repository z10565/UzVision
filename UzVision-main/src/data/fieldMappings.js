// ─── Field Mapper ───────────────────────────────────────────────────────────
// Maps diverse field names used across government services to the
// standardized profile fields we store internally.
//
// Pattern: alias → canonical profile key

export const FIELD_ALIAS_MAP = {
  // Name variants
  name: 'full_name',
  citizen_name: 'full_name',
  applicant_name: 'full_name',
  full_name: 'full_name',
  firstname: 'first_name',
  lastname: 'last_name',
  surname: 'last_name',

  // ID variants
  passport_id: 'id_number',
  national_id: 'id_number',
  id_card: 'id_number',
  passport_number: 'id_number',
  pinfl: 'id_number',
  id_number: 'id_number',

  // Date of birth variants
  dob: 'date_of_birth',
  birth_date: 'date_of_birth',
  birthday: 'date_of_birth',
  date_of_birth: 'date_of_birth',

  // Address variants
  propiska: 'residential_address',
  address: 'residential_address',
  home_address: 'residential_address',
  current_address: 'residential_address',
  living_address: 'residential_address',
  residential_address: 'residential_address',
  registered_address: 'residential_address',

  // City / Region variants
  place_of_residence: 'city',
  district: 'city',

  // Income variants
  salary: 'monthly_income',
  income: 'monthly_income',
  wage: 'monthly_income',
  net_salary: 'monthly_income',
  monthly_salary: 'monthly_income',
  monthly_income: 'monthly_income',
  yearly_income: 'annual_income',
  annual_salary: 'annual_income',

  // Family variants
  household_size: 'family_members',
  number_of_family_members: 'family_members',
  family_count: 'family_members',
  family_size: 'family_members',
  family_members: 'family_members',
  num_children: 'number_of_children',
  children_count: 'number_of_children',
  kids_count: 'number_of_children',
  number_of_children: 'number_of_children',
  minors: 'children_under_18',
  underage_children: 'children_under_18',
  children_under_18: 'children_under_18',

  // Contact variants
  mobile: 'phone',
  telephone: 'phone',
  contact_number: 'phone',
  phone_number: 'phone',
  phone: 'phone',
  email_address: 'email',
  contact_email: 'email',
  email: 'email',

  // Employment variants
  job_status: 'employment_status',
  work_status: 'employment_status',
  employment_status: 'employment_status',
  company: 'employer',
  workplace: 'employer',
  employer: 'employer',
  job_title: 'occupation',
  position: 'occupation',
  profession: 'occupation',
  occupation: 'occupation',

  // Bank / financial variants
  iban: 'bank_account',
  account_number: 'bank_account',
  bank_details: 'bank_account',
  bank_account: 'bank_account',

  // Marital status variants
  family_status: 'marital_status',
  civil_status: 'marital_status',
  marital_status: 'marital_status',

  // Property variants
  property_ownership: 'owns_property',
  owns_property: 'owns_property',

  // Misc
  nationality: 'nationality',
  citizenship: 'nationality',
  gender: 'gender',
  sex: 'gender',
  spouse: 'spouse_name',
  spouse_full_name: 'spouse_name',
  spouse_name: 'spouse_name',
  region: 'region',
  city: 'city',
  postal_code: 'postal_code',
  zip_code: 'postal_code',
};

// Human-readable labels for form fields
export const FIELD_LABELS = {
  full_name: 'Full Name',
  first_name: 'First Name',
  last_name: 'Last Name',
  id_number: 'National ID / Passport Number',
  date_of_birth: 'Date of Birth',
  gender: 'Gender',
  nationality: 'Nationality',
  phone: 'Phone Number',
  email: 'Email Address',
  residential_address: 'Residential Address',
  city: 'City',
  region: 'Region',
  postal_code: 'Postal Code',
  marital_status: 'Marital Status',
  family_members: 'Number of Family Members',
  family_size: 'Family Size',
  number_of_children: 'Number of Children',
  children_under_18: 'Children Under 18',
  spouse_name: "Spouse's Full Name",
  monthly_income: 'Monthly Income (UZS)',
  annual_income: 'Annual Income (UZS)',
  employment_status: 'Employment Status',
  employer: 'Employer / Organization',
  occupation: 'Occupation / Job Title',
  bank_account: 'Bank Account (IBAN)',
  owns_property: 'Do you own property?',
  property_type: 'Property Type',
  property_value: 'Property Value (UZS)',
};

// Input types for each field
export const FIELD_TYPES = {
  date_of_birth: 'date',
  monthly_income: 'number',
  annual_income: 'number',
  family_members: 'number',
  family_size: 'number',
  number_of_children: 'number',
  children_under_18: 'number',
  property_value: 'number',
  email: 'email',
  phone: 'tel',
  owns_property: 'select',
  gender: 'select',
  marital_status: 'select',
  employment_status: 'select',
};

// Options for select fields
export const FIELD_OPTIONS = {
  owns_property: [
    { value: 'true', label: 'Yes' },
    { value: 'false', label: 'No' },
  ],
  gender: [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
  ],
  marital_status: [
    { value: 'single', label: 'Single' },
    { value: 'married', label: 'Married' },
    { value: 'divorced', label: 'Divorced' },
    { value: 'widowed', label: 'Widowed' },
  ],
  employment_status: [
    { value: 'employed', label: 'Employed' },
    { value: 'self_employed', label: 'Self-employed' },
    { value: 'unemployed', label: 'Unemployed' },
    { value: 'student', label: 'Student' },
    { value: 'retired', label: 'Retired' },
  ],
};
