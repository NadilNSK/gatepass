/**
 * SFGPACS formatting utilities — Natural Industrial Enterprise conventions:
 * - Privacy-by-design masked NICs (e.g., 81245****V)
 * - Uppercase normalized license plates
 * - Metric weights in kg with tabular-nums
 * - 24-hour factory timestamps
 */

export function maskNic(rawNic: string): string {
  const cleaned = rawNic.trim().toUpperCase();
  if (cleaned.length <= 5) {
    return '****';
  }
  const suffix = cleaned.slice(-1);
  const prefix = cleaned.slice(0, Math.min(5, cleaned.length - 5));
  return `${prefix}****${suffix}`;
}

export function normalizePlate(rawPlate: string): string {
  return rawPlate.trim().replace(/\s+/g, ' ').toUpperCase();
}

export function formatWeightKg(valueKg: number): string {
  return `${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(valueKg)} kg`;
}

export function formatFactoryDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-GB', { month: 'short' });
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year}, ${hours}:${minutes}`;
}
