import { prisma } from "@/lib/db";

export default async function CategoryPage({ params }: { params: Promise<{ locale: string; categorySlug: string }> }) {
  const { locale, categorySlug } = await params;
  const parent = await prisma.category.findUnique({
    where: { slug: params.categorySlug },
    include: { translations: true, items: { include: { translations: true, sizes: { include: { translations: true, prices: true } } } } },
  });
  if (!parent) return null;
  const t = parent.translations.find((x) => x.locale === locale)?.name ?? parent.slug;
  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">{t}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {parent.items.map((it) => {
          const name = it.translations.find((x) => x.locale === locale)?.name ?? it.id;
          return (
            <div key={it.id} className="rounded-lg border p-4">
              <div className="font-semibold">{name}</div>
              <ul className="text-sm text-gray-600 mt-2">
                {it.sizes.map((s) => {
                  const label = s.translations.find((x) => x.locale === locale)?.label ?? s.sizeCode;
                  const price = s.prices[0]?.amount?.toString() ?? "";
                  return (
                    <li key={s.id}>{label} - {price} IQD</li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </main>
  );
}


