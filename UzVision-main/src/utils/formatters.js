// Formatting utilities for display

/**
 * Formats a number as UZS currency.
 * @param {number} amount
 * @returns {string}
 */
export function formatCurrency(amount) {
  if (!amount && amount !== 0) return '—';
  return new Intl.NumberFormat('uz-UZ', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(amount) + ' UZS';
}

/**
 * Formats an ISO date string to a readable format.
 * @param {string} dateStr - e.g. "1990-03-15"
 * @returns {string} e.g. "March 15, 1990"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}

/**
 * Calculates profile completion percentage.
 * @param {Object} profileCompleteness
 * @returns {{ percentage: number, totalFields: number, completedFields: number }}
 */
export function calcProfileCompletion(profileCompleteness) {
  let totalFields = 0;
  let completedFields = 0;

  for (const section of Object.values(profileCompleteness)) {
    totalFields += section.fields.length;
    completedFields += section.completed.length;
  }

  const percentage = Math.round((completedFields / totalFields) * 100);
  return { percentage, totalFields, completedFields };
}

/**
 * Returns initials from a full name.
 * @param {string} name
 * @returns {string} e.g. "AT"
 */
export function getInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Truncates a string with ellipsis.
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(str, maxLength = 60) {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '…';
}
