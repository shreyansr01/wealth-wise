/**
 * Number formatting utilities for Indian financial system (en-IN).
 */

export function formatWithCommas(value: string): string {
  // Remove any non-digit characters except for decimal point
  const cleanValue = value.replace(/[^\d.]/g, '');
  if (!cleanValue) return '';

  const parts = cleanValue.split('.');
  const integerPart = parts[0];
  const decimalPart = parts[1];

  let formattedInteger = integerPart;
  if (integerPart.length > 3) {
    const lastThree = integerPart.slice(-3);
    const leading = integerPart.slice(0, -3);
    const formattedLeading = leading.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    formattedInteger = `${formattedLeading},${lastThree}`;
  }

  if (cleanValue.includes('.')) {
    return `${formattedInteger}.${decimalPart !== undefined ? decimalPart.slice(0, 2) : ''}`;
  }

  return formattedInteger;
}

export function removeCommas(value: string): string {
  return value.replace(/,/g, '');
}

export function formatLargeNumber(value: number | string | null | undefined): string {
  if (value === null || value === undefined) return "₹0";

  const numValue = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(numValue)) return "₹0";

  const isNegative = numValue < 0;
  const roundedValue = Math.floor(Math.abs(numValue));

  return `${isNegative ? '-' : ''}₹${roundedValue.toLocaleString('en-IN')}`;
}

/**
 * Format rupee amounts compactly (Cr / L / K) for tight spaces like chart centers.
 */
export function formatCompactCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined || isNaN(value)) return "₹0";

  const isNegative = value < 0;
  const abs = Math.abs(value);
  const prefix = isNegative ? "-" : "";

  const trimTrailingZero = (num: number, decimals = 1) =>
    num.toFixed(decimals).replace(/\.0+$/, "");

  if (abs >= 10000000) {
    const cr = abs / 10000000;
    return `${prefix}₹${trimTrailingZero(cr, cr >= 100 ? 0 : 1)} Cr`;
  }
  if (abs >= 100000) {
    const l = abs / 100000;
    return `${prefix}₹${trimTrailingZero(l, l >= 100 ? 0 : 1)} L`;
  }
  if (abs >= 1000) {
    const k = abs / 1000;
    return `${prefix}₹${trimTrailingZero(k, k >= 100 ? 0 : 1)} K`;
  }

  return `${prefix}₹${Math.floor(abs).toLocaleString("en-IN")}`;
}
