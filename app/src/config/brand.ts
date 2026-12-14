/** Single source for the product name. Never hard-code the name in components. */
export const BRAND = {
  company: 'Simulate-X',
  product: 'Simulate-X Electrical',
  wordmark: 'SIMULATE-X',
  tag: 'ELECTRICAL',
  logo: '/brand/simulate-x-logo.png',
  mark: '/brand/simulate-x-mark.png',
} as const;

export const pageTitle = (title?: string): string => (title ? `${title} | ${BRAND.product}` : BRAND.product);
