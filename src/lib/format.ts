export function formatPKR(amount: number): string {
  if (isNaN(amount)) return 'Rs 0';
  return 'Rs ' + amount.toLocaleString('en-PK', { maximumFractionDigits: 0 });
}

export function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return iso;
  }
}

export function monthKey(iso: string): string {
  return iso.slice(0, 7); // YYYY-MM
}

export function currentMonthKey(): string {
  return new Date().toISOString().slice(0, 7);
}
