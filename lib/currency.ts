export function formatKES(amount: number): string {
  try {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      currencyDisplay: 'symbol',
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `KSh ${Math.round(amount).toLocaleString('en-KE')}`;
  }
}


