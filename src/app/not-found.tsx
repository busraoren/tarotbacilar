import Link from "next/link";

export default function NotFound() {
  return (
    <main id="icerik" className="mx-auto w-full max-w-2xl px-5 py-16 text-center">
      <p className="font-display text-sm tracking-[0.3em] text-sand-300">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-gold-400">Bu sayfa bulunamadı</h1>
      <p className="mt-4 text-xl text-sand-200">
        Aradığın kart masadan kalkmış olabilir. Ana sayfaya dönüp yeni bir açılım seçebilirsin.
      </p>
      <p className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center border border-gold-700 px-5 py-2 font-display text-sm tracking-[0.12em]">
          ANA SAYFA
        </Link>
        <Link href="/tarot" className="inline-flex min-h-11 items-center border border-gold-700 px-5 py-2 font-display text-sm tracking-[0.12em]">
          TAROT AÇILIMLARI
        </Link>
      </p>
    </main>
  );
}
