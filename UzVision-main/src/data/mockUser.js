// Mock authenticated user and citizen profile data

export const mockUser = {
  id: 'usr_001',
  email: 'alisher.tashkentov@gmail.com',
  password: 'demo1234', // for demo login
  role: 'citizen',
  created_at: '2023-05-10',
};

export const mockProfile = {
  // Personal Information
  full_name: 'Alisher Tashkentov',
  first_name: 'Alisher',
  last_name: 'Tashkentov',
  id_number: 'AA1234567',
  date_of_birth: '1990-03-15',
  gender: 'male',
  phone: '+998 90 123 45 67',
  email: 'alisher.tashkentov@gmail.com',
  nationality: 'Uzbek',

  // Address Information
  residential_address: 'Yunusobod district, Tashkent',
  city: 'Tashkent',
  region: 'Tashkent City',
  postal_code: '100093',
  propiska: 'Yunusobod district, Tashkent', // alias for address

  // Family Information
  marital_status: 'married',
  family_members: 5,
  family_size: 5,
  number_of_children: 3,
  children_under_18: 3,
  spouse_name: 'Malika Tashkentova',

  // Financial Information
  monthly_income: 4500000, // UZS
  salary: 4500000,
  annual_income: 54000000,
  employment_status: 'employed',
  employer: 'Tashkent State Technical University',
  occupation: 'Software Engineer',
  bank_account: 'UZ21 0000 0000 0000 0000 0001',

  // Property
  owns_property: true,
  property_type: 'apartment',
  property_value: 120000000,
};

// Fields that have been filled in the profile (used for completeness calculation)
export const profileCompleteness = {
  personal: {
    label: 'Personal Information',
    fields: ['full_name', 'id_number', 'date_of_birth', 'gender', 'phone', 'email', 'nationality'],
    completed: ['full_name', 'id_number', 'date_of_birth', 'gender', 'phone', 'email', 'nationality'],
  },
  address: {
    label: 'Address',
    fields: ['residential_address', 'city', 'region', 'postal_code'],
    completed: ['residential_address', 'city', 'region', 'postal_code'],
  },
  family: {
    label: 'Family',
    fields: ['marital_status', 'family_members', 'number_of_children', 'spouse_name'],
    completed: ['marital_status', 'family_members', 'number_of_children', 'spouse_name'],
  },
  income: {
    label: 'Income & Employment',
    fields: ['monthly_income', 'employment_status', 'employer', 'occupation', 'bank_account'],
    completed: ['monthly_income', 'employment_status', 'employer'],
  },
};
