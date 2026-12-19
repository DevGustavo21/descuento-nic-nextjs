import { FALLBACK_FILTERS } from "@/lib/fallback";
import { API_URL, type Coupon, type FiltersPayload } from "@/lib/types";

export async function loadCatalog(category?: string) {
  const params = new URLSearchParams({ per_page: "48" });
  if (category) params.set("category", category);

  try {
    // Without a timeout an unreachable API hangs the build past Vercel's 60s page limit.
    const signal = AbortSignal.timeout(15_000);
    const [couponsRes, filtersRes] = await Promise.all([
      fetch(`${API_URL}/coupons?${params}`, { next: { revalidate: 30 }, signal }),
      fetch(`${API_URL}/filters`, { next: { revalidate: 120 }, signal }),
    ]);

    if (!couponsRes.ok || !filtersRes.ok) {
      throw new Error("API unavailable");
    }

    const couponsJson = await couponsRes.json();
    const filters = (await filtersRes.json()) as FiltersPayload;
    const coupons = (couponsJson.data ?? couponsJson) as Coupon[];

    return {
      coupons: Array.isArray(coupons) ? coupons : [],
      filters,
    };
  } catch {
    // No demo coupons — empty catalog until the API responds with real data.
    return { coupons: [] as Coupon[], filters: FALLBACK_FILTERS };
  }
}
