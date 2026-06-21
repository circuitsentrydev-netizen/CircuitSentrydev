export interface SaleStatus {
  isActive: boolean;
  discountPercent: number;
  weekStart: Date | null;
  weekEnd: Date | null;
  daysUntilNext: number | null;
}

function getThirdWeekRange(year: number, month: number): { start: Date; end: Date } {
  const start = new Date(year, month, 15, 0, 0, 0, 0);
  const end = new Date(year, month, 21, 23, 59, 59, 999);
  return { start, end };
}

export function getSaleStatus(now: Date = new Date()): SaleStatus {
  const year = now.getFullYear();
  const month = now.getMonth();
  const { start, end } = getThirdWeekRange(year, month);

  if (now >= start && now <= end) {
    return {
      isActive: true,
      discountPercent: 20,
      weekStart: start,
      weekEnd: end,
      daysUntilNext: null,
    };
  }

  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;
  const nextStart = getThirdWeekRange(nextYear, nextMonth).start;

  const msUntilNext = nextStart.getTime() - now.getTime();
  const daysUntilNext = Math.ceil(msUntilNext / (1000 * 60 * 60 * 24));

  return {
    isActive: false,
    discountPercent: 20,
    weekStart: null,
    weekEnd: null,
    daysUntilNext,
  };
}

export function applyDiscount(price: number, discountPercent: number): number {
  return Math.round(price * (1 - discountPercent / 100));
}

export function formatDiscountedPrice(
  original: string,
  discountPercent: number
): { original: string; discounted: string } | null {
  const match = original.match(/R([\d,]+)/);
  if (!match) return null;
  const num = parseInt(match[1].replace(/,/g, ""), 10);
  const discounted = applyDiscount(num, discountPercent);
  return {
    original,
    discounted: `R${discounted.toLocaleString("en-ZA")}`,
  };
}
