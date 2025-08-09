import { prisma } from "@/lib/db";

async function getCategories(locale: string) {
  const cats = await prisma.category.findMany({
    where: { parentId: null, isActive: true },
    include: { translations: true, children: { include: { translations: true } } },
    orderBy: { sortOrder: "asc" },
  });
  return cats.map((c) => ({
    id: c.id,
    name: c.translations.find((t) => t.locale === locale)?.name ?? c.slug,
    children: c.children.map((ch) => ({ id: ch.id, slug: ch.slug, name: ch.translations.find((t) => t.locale === locale)?.name ?? ch.slug })),
  }));
}

export default async function MenuPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const categories = await getCategories(locale);
  return (
    <main className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Menu</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c.id} className="rounded-lg border p-4 bg-white/70 backdrop-blur">
            <div className="text-xl font-semibold mb-2">{c.name}</div>
            <ul className="space-y-1">
              {c.children.map((ch) => (
                <li key={ch.id} className="text-azadi-primary">{ch.name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}


