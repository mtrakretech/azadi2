import { prisma } from "@/lib/db";

export default async function ItemPage({ params }: { params: Promise<{ locale: string; itemId: string }> }) {
  const { locale, itemId } = await params;
  const item = await prisma.item.findUnique({
    where: { id: itemId },
    include: { translations: true, sizes: { include: { translations: true, prices: true } } },
  });
  if (!item) return null;
  const t = item.translations.find((x) => x.locale === locale);
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">{t?.name ?? "Item"}</h1>
      <p className="text-gray-600 mb-4">{t?.description}</p>
      <div className="space-y-2">
        {item.sizes.map((s) => {
          const label = s.translations.find((x) => x.locale === locale)?.label ?? s.sizeCode;
          const price = s.prices[0]?.amount?.toString() ?? "";
          return (
            <div key={s.id} className="rounded border p-3 flex items-center justify-between">
              <div>{label}</div>
              <div className="font-semibold">{price} IQD</div>
            </div>
          );
        })}
      </div>
    </main>
  );
}


