const money = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN", maximumFractionDigits: 0 });
const integer = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 0 });
const monthName = new Intl.DateTimeFormat("es-PE", { month: "long", timeZone: "UTC" });
const shortDate = new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const formatMoney = (value: number) => money.format(value);
export const formatNumber = (value: number) => integer.format(value);
export const formatDate = (isoDate: string) => shortDate.format(new Date(isoDate));

/** "2026-03" -> "Marzo" */
export function formatMonth(month: string): string {
  const name = monthName.format(new Date(`${month}-01`));
  return name.charAt(0).toUpperCase() + name.slice(1);
}
