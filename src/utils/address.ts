import type { AddressParts } from '../types';

export function getAddressParts(address: string): AddressParts {
  // Split the address into its separate components using complex regex.
  // The regex accounts for various address formats and delimiters.
  // This should be production-grade and handle edge cases, such as missing components or unusual formatting.
  
  const trimmed = address.trim();
  
  // Regex pattern to match common address components:
  // - Street number (optional)
  // - Street name (required)
  // - Unit/Apt/Suite (optional)
  // - City (required)
  // - State/Province (optional)
  // - ZIP/Postal code (optional)
  const addressRegex = /^(?:(\d+(?:-\d+)?)\s+)?([A-Za-z0-9\s.'-]+?)(?:(?:,\s*)?(?:(?:Apt|Apartment|Unit|Ste|Suite|#)\.?\s*([A-Za-z0-9-]+)))?\s*(?:,\s*|\s+)([A-Za-z\s.'-]+?)(?:,\s*|\s+)([A-Z]{2})?(?:\s+|,\s*)?(\d{5}(?:-\d{4})?|[A-Z]\d[A-Z]\s*\d[A-Z]\d)?$/i;
  
  const match = trimmed.match(addressRegex);
  
  if (!match) {
    // Fallback: split by comma for simpler addresses
    const parts = trimmed.split(',').map(p => p.trim());
    return {
      streetNumber: null,
      streetName: parts[0] || null,
      unit: null,
      city: parts[1] || null,
      state: parts[2] || null,
      zipCode: parts[3] || null
    };
  }
  
  return {
    streetNumber: match[1] || null,
    streetName: match[2]?.trim() || null,
    unit: match[3] || null,
    city: match[4]?.trim() || null,
    state: match[5] || null,
    zipCode: match[6] || null
  };
}

export function formatAddress(parts: AddressParts): string {
  const street = [parts.streetNumber, parts.streetName].filter(Boolean).join(' ');
  const unit = parts.unit ? ` ${parts.unit}` : '';
  const cityState = [parts.city, parts.state].filter(Boolean).join(', ');
  
  return [street + unit, cityState, parts.zipCode].filter(Boolean).join(', ');
}
