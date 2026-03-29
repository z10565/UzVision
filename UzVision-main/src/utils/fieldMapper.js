// ─── Smart Field Mapper & Autofill Engine ────────────────────────────────────
// Core utility: maps service-required field names → profile keys,
// then fills form values from the citizen's stored profile.

import { FIELD_ALIAS_MAP } from '../data/fieldMappings';

/**
 * Resolves a field name (possibly an alias) to its canonical profile key.
 * Example: "propiska" → "residential_address", "salary" → "monthly_income"
 *
 * @param {string} fieldName - The field name from the service's required_fields list
 * @returns {string} The canonical profile key
 */
export function resolveFieldKey(fieldName) {
  const normalized = fieldName.toLowerCase().trim();
  return FIELD_ALIAS_MAP[normalized] || normalized;
}

/**
 * Formats a profile value for display in a form input.
 * Handles numbers, booleans, and strings.
 *
 * @param {any} value - Raw value from the profile
 * @returns {string} String-formatted value suitable for an input
 */
function formatValue(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'boolean') return value.toString();
  return String(value);
}

/**
 * Main autofill function: given a list of required field names and
 * the citizen profile, returns a map of { fieldName → { value, autofilled, profileKey } }
 *
 * @param {string[]} requiredFields - Array of field names from the service definition
 * @param {Object} profile - The citizen's stored profile object
 * @returns {Object} Map of field name to autofill result
 */
export function autofillFields(requiredFields, profile) {
  const result = {};

  for (const fieldName of requiredFields) {
    const canonicalKey = resolveFieldKey(fieldName);
    const profileValue = profile[canonicalKey];

    if (profileValue !== undefined && profileValue !== null && profileValue !== '') {
      result[fieldName] = {
        value: formatValue(profileValue),
        autofilled: true,
        profileKey: canonicalKey,
      };
    } else {
      // Try a fuzzy second-pass: look for any profile key that contains the field name
      const fuzzyKey = Object.keys(profile).find(
        (k) => k.includes(fieldName) || fieldName.includes(k)
      );

      if (fuzzyKey && profile[fuzzyKey] !== undefined && profile[fuzzyKey] !== '') {
        result[fieldName] = {
          value: formatValue(profile[fuzzyKey]),
          autofilled: true,
          profileKey: fuzzyKey,
        };
      } else {
        result[fieldName] = {
          value: '',
          autofilled: false,
          profileKey: canonicalKey,
        };
      }
    }
  }

  return result;
}

/**
 * Calculates autofill coverage percentage.
 *
 * @param {Object} autofillResult - Result from autofillFields()
 * @returns {{ filled: number, total: number, percentage: number }}
 */
export function getAutofillStats(autofillResult) {
  const entries = Object.values(autofillResult);
  const total = entries.length;
  const filled = entries.filter((e) => e.autofilled).length;
  const percentage = total > 0 ? Math.round((filled / total) * 100) : 0;
  return { filled, total, percentage };
}

/**
 * Returns which profile fields are missing for a given service.
 *
 * @param {string[]} requiredFields - Fields required by the service
 * @param {Object} profile - Citizen profile
 * @returns {string[]} Array of field names that are missing from the profile
 */
export function getMissingFields(requiredFields, profile) {
  return requiredFields.filter((fieldName) => {
    const canonicalKey = resolveFieldKey(fieldName);
    const value = profile[canonicalKey];
    return value === undefined || value === null || value === '';
  });
}
