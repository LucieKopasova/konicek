# Koníček 🐴

Tinder pro koně. Jen frontend: React + TypeScript + Vite, Tailwind CSS v4, `motion`, Vitest, npm.
Zadání je v `podklady/brief.md`, skica v `podklady/skica.png`, data v `podklady/kone.json`.
Složku `podklady/` nemaž, nepřesouvej ani neformátuj.

## Příkazy

- `npm run dev`: vývojový server
- `npm run build`: kontrola typů a build
- `npm test`: testy (Vitest)
- `npm run lint` / `npm run format`: oxlint / Prettier

## Pravidla

- Funkční komponenty s pojmenovaným exportem (`export function HorseCard`), jedna komponenta na soubor v `src/components/`.
- Logika bez Reactu patří do `src/lib/` a test k ní leží hned vedle (`swipe.ts` + `swipe.test.ts`).
- Texty v UI česky a s humorem (koňské slovní hříčky vítány). Kód, názvy a komentáře anglicky.
- Barvy, fonty a zaoblení ber jen z design tokenů v `@theme` v `src/index.css`. Žádné natvrdo zadané hex barvy ani `rounded-[13px]`.
  Žádný fialový gradient.
- Žádné nové závislosti bez zeptání.
- Než řekneš „hotovo“, musí projít `npm run build` i `npm test`.
- Commity malé, zprávy česky v rozkazovacím způsobu („Přidej kartu koně“).
