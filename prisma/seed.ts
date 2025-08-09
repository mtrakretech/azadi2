import { PrismaClient } from "@prisma/client";
// @ts-ignore - JSON import with tsx runner
import data from "./seed-data.json" assert { type: "json" };

const prisma = new PrismaClient();

async function main() {
  // Categories
  for (const c of (data as any).categories) {
    const cat = await prisma.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        slug: c.slug,
        translations: {
          create: Object.entries(c.translations).map(([locale, name]) => ({ locale, name: name as string })),
        },
      },
    });
    if (c.children) {
      for (const ch of c.children) {
        await prisma.category.upsert({
          where: { slug: ch.slug },
          update: {},
          create: {
            slug: ch.slug,
            parentId: cat.id,
            translations: {
              create: Object.entries(ch.translations).map(([locale, name]) => ({ locale, name: name as string })),
            },
          },
        });
      }
    }
  }

  // Items
  for (const i of (data as any).items ?? []) {
    const category = await prisma.category.findUnique({ where: { slug: i.categorySlug } });
    if (!category) continue;
    const item = await prisma.item.create({
      data: {
        categoryId: category.id,
        sku: i.sku,
        imageUrl: i.imageUrl,
        translations: {
          create: Object.entries(i.translations).map(([locale, t]: any) => ({
            locale,
            name: t.name,
            description: t.description,
          })),
        },
      },
    });
    for (const s of i.sizes ?? []) {
      const size = await prisma.itemSize.create({ data: { itemId: item.id, sizeCode: s.sizeCode } });
      await prisma.itemSizeTranslation.createMany({
        data: Object.entries(s.translations).map(([locale, t]: any) => ({
          itemSizeId: size.id,
          locale,
          label: t.label,
        })),
      });
      await prisma.price.create({ data: { itemSizeId: size.id, currency: s.price.currency, amount: s.price.amount } });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });


