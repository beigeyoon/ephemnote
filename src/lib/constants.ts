export const EXPIRY_OPTIONS = [
  { value: '1h', label: '1시간' },
  { value: '24h', label: '24시간' },
  { value: '7d', label: '7일' },
  { value: '30d', label: '30일' },
] as const;

export const EXPIRY_VALUES = {
  '1h': 1 * 60 * 60 * 1000, // 1시간 (밀리초)
  '24h': 24 * 60 * 60 * 1000, // 24시간
  '7d': 7 * 24 * 60 * 60 * 1000, // 7일
  '30d': 30 * 24 * 60 * 60 * 1000, // 30일
} as const;

export type ExpiryOption = (typeof EXPIRY_OPTIONS)[number]['value'];
