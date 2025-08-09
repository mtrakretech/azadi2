import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get("categoryId");
  const locale = searchParams.get("locale") ?? "en";
  const items = await prisma.item.findMany({
    where: { categoryId: categoryId ?? undefined },
    include: { translations: true, sizes: { include: { translations: true, prices: true } } },
  });
  const data = items.map((it) => ({
    id: it.id,
    name: it.translations.find((t) => t.locale === locale)?.name ?? it.id,
    sizes: it.sizes.map((s) => ({
      id: s.id,
      label: s.translations.find((t) => t.locale === locale)?.label ?? s.sizeCode,
      price: s.prices[0]?.amount ?? null,
    })),
  }));
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const payload = await request.json();
  const created = await prisma.item.create({ data: payload });
  return NextResponse.json({ id: created.id });
}


