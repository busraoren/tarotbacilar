"use client";

import { useState } from "react";
import type { Spread } from "@/lib/spreads";
import { secureShuffle, randomTilt } from "@/lib/shuffle";

export type TableCard = {
  id: number;
  name: string;
  keywords: string[];
};

type Picked = {
  card: TableCard;
  tilt: number;
  revealed: boolean;
};

/** Kart sayısına göre kart genişliği (masa genişliğinin yüzdesi) */
function cardWidthFor(count: number) {
  if (count <= 1) return 34;
  if (count <= 3) return 22;
  if (count <= 7) return 16;
  return 14;
}

const backStyle = {
  backgroundColor: "#6b4526",
  backgroundImage: "url(/cards/back.svg)",
  backgroundSize: "100% 100%",
};

const buttonClass =
  "rounded-full bg-bronze-600 px-6 py-2.5 text-lg text-parchment-50 transition-colors hover:bg-bronze-700";

export default function SpreadTable({
  spread,
  cards,
}: {
  spread: Spread;
  cards: TableCard[];
}) {
  const [deck, setDeck] = useState<TableCard[] | null>(null);
  const [used, setUsed] = useState<number[]>([]);
  const [picked, setPicked] = useState<Picked[]>([]);

  const needed = spread.positions.length;
  const enough = cards.length >= needed;
  const width = cardWidthFor(needed);

  const picking = deck !== null && picked.length < needed;
  const allPicked = picked.length === needed;
  const allRevealed = allPicked && picked.every((p) => p.revealed);

  function handleShuffle() {
    setDeck(secureShuffle(cards));
    setUsed([]);
    setPicked([]);
  }

  function pickCard(index: number) {
    if (!deck || picked.length >= needed || used.includes(index)) return;
    setUsed([...used, index]);
    setPicked([
      ...picked,
      { card: deck[index], tilt: randomTilt(4), revealed: false },
    ]);
  }

  function flip(index: number) {
    setPicked((prev) =>
      prev.map((p, i) => (i === index ? { ...p, revealed: !p.revealed } : p)),
    );
  }

  function revealAll() {
    setPicked((prev) => prev.map((p) => ({ ...p, revealed: true })));
  }

  return (
    <div className="w-full">
      <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleShuffle}
          disabled={!enough}
          className={`${buttonClass} disabled:opacity-50`}
        >
          {deck ? "Yeniden Karıştır" : "Kartları Karıştır"}
        </button>
        {allPicked && !allRevealed && (
          <button
            type="button"
            onClick={revealAll}
            className="rounded-full border border-bronze-600 px-6 py-2.5 text-lg text-bronze-700 transition-colors hover:bg-parchment-200"
          >
            Hepsini Çevir
          </button>
        )}
      </div>

      {!enough && (
        <p className="mb-4 text-center text-sepia">
          Bu açılım için veritabanında yeterli kart yok ({cards.length}/
          {needed}).
        </p>
      )}

      {!deck && enough && (
        <p className="mb-4 text-center text-xl text-sepia">
          Zihnini sakinleştir, sorunu düşün ve kartları karıştır.
        </p>
      )}

      {/* MASA */}
      <div
        className={`relative mx-auto w-full rounded-xl border border-bronze-400/50 bg-parchment-200/40 ${
          needed <= 1 ? "max-w-sm" : "max-w-4xl"
        }`}
        style={{ aspectRatio: spread.aspect }}
      >
        {spread.positions.map((pos, i) => {
          const item = picked[i];
          const rotation = (pos.rotate ?? 0) + (item?.tilt ?? 0);
          const isNext = picking && i === picked.length;

          return (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                width: `${width}%`,
                aspectRatio: "7 / 12",
                zIndex: pos.z ?? 1,
                transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
              }}
            >
              {item ? (
                <button
                  type="button"
                  onClick={() => flip(i)}
                  aria-label={`${pos.label}: kartı çevir`}
                  className="relative block h-full w-full cursor-pointer"
                  style={{ perspective: "800px" }}
                >
                  <div
                    className="relative h-full w-full transition-transform duration-700"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: item.revealed
                        ? "rotateY(180deg)"
                        : "rotateY(0deg)",
                    }}
                  >
                    <div
                      className="absolute inset-0 rounded-md shadow-lg"
                      style={{ ...backStyle, backfaceVisibility: "hidden" }}
                    />
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-md border-2 border-bronze-500 bg-parchment-50 p-1 text-center shadow-lg"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >
                      <span className="text-[0.65rem] font-semibold leading-tight text-ink sm:text-base">
                        {item.card.name}
                      </span>
                      <span className="hidden text-xs leading-tight text-sepia sm:block">
                        {item.card.keywords[0]}
                      </span>
                    </div>
                  </div>
                </button>
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center rounded-md border-2 border-dashed p-1 text-center text-[0.6rem] leading-tight sm:text-sm ${
                    isNext
                      ? "border-bronze-600 bg-parchment-50/70 text-bronze-700"
                      : "border-bronze-400/50 text-sepia/70"
                  }`}
                >
                  {pos.label}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* SEÇİLEN KARTLARIN LİSTESİ */}
      {picked.length > 0 && (
        <ul className="mx-auto mt-6 grid max-w-4xl gap-2 text-lg sm:grid-cols-2">
          {spread.positions.map((pos, i) => (
            <li key={i} className="text-ink">
              <span className="text-bronze-700">
                {i + 1}. {pos.label}:
              </span>{" "}
              {picked[i]?.revealed ? picked[i].card.name : "?"}
            </li>
          ))}
        </ul>
      )}

      {/* DESTE: kart ızgarası, kullanıcı buradan seçer */}
      {deck && (
        <section className="mt-10">
          <p className="mb-4 text-center text-2xl text-bronze-700">
            {picking
              ? `"${spread.positions[picked.length].label}" için bir kart seç (${picked.length}/${needed})`
              : "Kartların seçildi. Şimdi kartlara dokunarak çevir."}
          </p>
          <div className="mx-auto grid max-w-5xl grid-cols-5 gap-2 sm:grid-cols-8 sm:gap-3 lg:grid-cols-10">
            {deck.map((c, i) => {
              const isUsed = used.includes(i);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => pickCard(i)}
                  disabled={isUsed || !picking}
                  aria-label="Kart seç"
                  className={`rounded-md shadow-md transition-all ${
                    isUsed
                      ? "pointer-events-none opacity-0"
                      : picking
                        ? "cursor-pointer hover:-translate-y-2 hover:shadow-xl hover:ring-2 hover:ring-bronze-400"
                        : "opacity-60"
                  }`}
                  style={{ ...backStyle, aspectRatio: "7 / 12" }}
                />
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}