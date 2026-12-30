const formatter = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' });

/** Prices are in euros, never in cents. */
export function formatPrice(price: number): string {
  return formatter.format(Math.max(price, 0));
}

export function parsePrice(text: string): number {
  return Number(text.replace(/[^0-9.]/g, ''));
}

export const isFree = (price: number) => price === 0;
