const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const currencyFormatter = new Intl.NumberFormat("ja-JP");

export function formatDate(date?: Date | null): string {
  if (!date) return "-";
  return dateFormatter.format(date);
}

export function formatCurrency(value: number): string {
  return `¥${currencyFormatter.format(value)}`;
}
