import Link from "next/link";

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-azadi-sand p-8">
      <h1 className="text-4xl sm:text-6xl font-bold text-azadi-primary">Azadi</h1>
      <p className="text-center max-w-xl text-gray-600">
        {locale === "en" && "Multilingual menu and admin dashboard"}
        {locale === "ar" && "قائمة متعددة اللغات ولوحة تحكم"}
        {locale === "ku" && "مێنیووەکی زمانە جۆراوجۆر و داشبۆرد"}
      </p>
      <div className="flex gap-4">
        <Link className="px-4 py-2 rounded bg-azadi-primary text-white" href={`/${locale}/menu`}>
          {locale === "en" ? "Enter menu" : locale === "ar" ? "ادخل القائمة" : "چوونە ژوورەوە"}
        </Link>
        <Link className="px-4 py-2 rounded bg-azadi-primary text-white" href={`/${locale}/dashboard`}>
          Admin
        </Link>
      </div>
    </main>
  );
}


