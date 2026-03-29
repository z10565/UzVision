// Form validation utilities

export const validators = {
  required: (value) => {
    if (!value || String(value).trim() === '') return 'This field is required';
    return null;
  },

  email: (value) => {
    if (!value) return 'Email is required';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(value)) return 'Please enter a valid email address';
    return null;
  },

  password: (value) => {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters';
    return null;
  },

  phone: (value) => {
    if (!value) return null; // optional
    const cleaned = value.replace(/\s/g, '');
    if (!/^\+?[\d]{9,15}$/.test(cleaned)) return 'Please enter a valid phone number';
    return null;
  },

  minLength: (min) => (value) => {
    if (!value || value.length < min) return `Must be at least ${min} characters`;
    return null;
  },
};

/**
 * Validates a form object against a rules map.
 * @param {Object} formData - { field: value }
 * @param {Object} rules - { field: validatorFn[] }
 * @returns {{ isValid: boolean, errors: Object }}
 */
export function validateForm(formData, rules) {
  const errors = {};

  for (const [field, fieldRules] of Object.entries(rules)) {
    for (const rule of fieldRules) {
      const error = rule(formData[field]);
      if (error) {
        errors[field] = error;
        break; // stop at first error per field
      }
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
