import { notFound } from "next/navigation";
import { Catalog } from "@/components/Catalog";
import { SiteFooter } from "@/components/SiteFooter";
import { loadCatalog } from "@/lib/catalog";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { coupons, filters } = await loadCatalog(slug);
  const category = filters.categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="flex min-h-dvh flex-1 flex-col">
      <p className="bg-navy px-4 py-2 text-center text-xs font-medium text-white">
        Cupones vigentes de negocios verificados en Nicaragua
      </p>
      <Catalog
        initialCoupons={coupons}
        filters={filters}
        lockedCategory={slug}
        heading={category.name}
      />
      <SiteFooter categories={filters.categories} />
    </div>
  );
}
