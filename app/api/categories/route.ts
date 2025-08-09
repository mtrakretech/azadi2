import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parentId = searchParams.get("parentId");
  const locale = searchParams.get("locale") ?? "en";
  const categories = await prisma.category.findMany({
    where: { parentId: parentId },
    include: { translations: true },
    orderBy: { sortOrder: "asc" },
  });
  const data = categories.map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.translations.find((t) => t.locale === locale)?.name ?? c.slug,
    sortOrder: c.sortOrder,
  }));
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const payload = await request.json();
  const { slug, parentId, translations } = payload as {
    slug: string;
    parentId?: string | null;
    translations: { locale: string; name: string }[];
  };
  const created = await prisma.category.create({
    data: {
      slug,
      parentId: parentId ?? null,
      translations: { create: translations },
    },
  });
  return NextResponse.json({ id: created.id });
}


