import type { Coupon } from "@/lib/types";

/** Lowercase and strip accents so "minima" finds "mínima" and "cafe" finds "Café". */
export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function haystack(coupon: Coupon): string {
  return normalizeSearch(
    [
      coupon.title,
      coupon.store,
      coupon.category,
      coupon.department,
      coupon.city,
      coupon.discount_label,
      coupon.terms ?? "",
    ].join(" "),
  );
}

/**
 * Every word of the query must appear somewhere in the coupon (any order),
 * so "combo burger" matches "Combo doble…" from "Burger House".
 */
export function matchesSearch(coupon: Coupon, query: string): boolean {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);

  if (words.length === 0) return true;

  const text = haystack(coupon);

  return words.every((word) => text.includes(word));
}
