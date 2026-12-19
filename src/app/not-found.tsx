import Link from 'next/link';

export default function NotFound() {
  return (
    <html lang="tr">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#f7f6f3] px-6 text-center text-[#232b34]">
        <p className="text-xs font-medium tracking-[0.2em] text-[#967a50] uppercase">404</p>
        <h1 className="mt-3 font-serif text-3xl font-medium text-[#0f1f33]">Sayfa bulunamadı</h1>
        <p className="mt-2 text-sm text-[#5d6874]">
          Aradığınız sayfa taşınmış veya kaldırılmış olabilir.
        </p>
        <Link
          href="/tr"
          className="mt-8 border border-[#0f1f33] px-6 py-2.5 text-xs font-medium tracking-wider text-[#0f1f33] uppercase transition-colors hover:bg-[#0f1f33] hover:text-[#f7f6f3]"
        >
          Ana Sayfaya Dön
        </Link>
      </body>
    </html>
  );
}
