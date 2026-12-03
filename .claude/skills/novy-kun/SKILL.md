---
name: novy-kun
description: Přidá do Koníčka nového koně podle popisu uživatelky. Vymyslí český profil (jméno, věk, plemeno, vzdálenost, vtipné bio do 90 znaků, 3 zájmy), nakreslí SVG portrét ve stylu ostatních v public/kone/ a zapíše koně do src/data/horses.ts. Použij, když chce uživatelka „přidat koně“, „nového koně“ nebo „nakreslit koně do appky“.
argument-hint: popis koně, např. „líná belgická kobyla, co miluje Netflix“
---

# Nový kůň 🐴

Z popisu uživatelky (`$ARGUMENTS`, jinak z její zprávy) udělej nového koně: profil, obrázek a záznam v datech.
Na nic se neptej, chybějící údaje vymysli tak, aby seděly k popisu. Zeptej se jen tehdy, když popis úplně chybí.

## 1. Profil

Objekt typu `Horse` (viz `src/data/horses.ts`):

| Pole         | Pravidla                                                                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`         | Jméno malými písmeny bez diakritiky a mezer (`Žofka` → `zofka`). Musí být unikátní, jinak přidej číslo (`bara2`).                            |
| `name`       | České jméno s diakritikou, ideálně s koňskou hříčkou nebo jako narážka na popis. Krátké, aby se s věkem vešlo na kartu.                      |
| `age`        | Celé číslo v letech. U vtipných „koní“ (houpací, trojský…) klidně absurdní.                                                                  |
| `breed`      | Česky. Skutečné plemeno, nebo vtipný popis v závorce: `Jednorožec (startup)`.                                                                |
| `distanceKm` | Číslo v km. Pod 1 km se zobrazí v metrech (`0.2` → „200 m od tebe“).                                                                         |
| `likesYou`   | `true` nebo `false`. Když popis nic neříká, vyber tak, aby byl zhruba poloviční poměr s ostatními koňmi.                                     |
| `bio`        | **Nejvýš 90 znaků** (počítej znaky, ne bajty). V první osobě, česky, vtipně, jako profil na seznamce. Koňské hříčky vítány. Max jedno emoji. |
| `interests`  | **Přesně 3** zájmy, malými písmeny (kromě vlastních jmen), 1–3 slova. Aspoň jeden ať je překvapivý.                                          |
| `photo`      | `kone/<id>.svg`                                                                                                                              |

Nekopíruj vtipy ani zájmy ostatních koní. Přečti si je v `src/data/horses.ts` a buď jiná.

## 2. Obrázek `public/kone/<id>.svg`

Všechny portréty mají **stejnou kostru** a liší se jen barvami, znaky a doplňkem. Neber je jako inspiraci, ale jako šablonu:

1. Zkopíruj `public/kone/pepik.svg` do `public/kone/<id>.svg` jako výchozí bod.
2. **Nech beze změny** (tvary i souřadnice): `viewBox="0 0 600 800"`, `clipPath id="head"`, obrys hlavy, uši, krk, kopečky dole, čumák s nozdrami a úsměvem, tvářičky (`#ff7f9b`, opacity .3), polohu očí (240/360, 388) a tvar hřívy.
3. **Změň** podle povahy koně:
   - **Pozadí:** dvě barvy `stop-color` v `#bg` (světlá nahoře, sytější dole). Stejnou spodní barvu použij pro první kopeček (`fill` u `M0,640 …`). Pastelové a teplé tóny. Zkontroluj, že stejné pozadí ještě nemá jiný kůň (`grep stop-color public/kone/*.svg`). Žádná fialová.
   - **Bublinky:** 14 bílých koleček (`<circle … fill="#fff" opacity=…>`) rozházej jinak, poloměr 4–14, opacity 0.25–0.6.
   - **Srst:** stejná barva pro hlavu i obě uši (`fill` na obou `M226,262…` / `M374,262…` a na hlavě `M300,190…`). Krk (`M196,800…`) o tón tmavší, čumák (`ellipse cx="300" cy="604"`) o tón světlejší, nebo naopak u tmavých koní.
   - **Hříva:** jedna barva na velký pramen vzadu (`M228,300…`), jeho tah, ofinu (`M236,214…`) a oba tahy v ofině.
   - **Znak na čele** v `<g clip-path="url(#head)">`: lysina (pruh), hvězda, puntíky, nebo nic.
   - **Oči:** ze stávajících vyber jeden styl a uprav: bělmo kolem panenky (Pepík), řasy (Bára), brýle, ospalá víčka (oblouk přes horní půlku oka)…
   - **Doplněk**, který napoví povahu, vždy na konci souboru: mašle, korunka, čelenka, sluchátka, čepice… Jednoduché geometrické tvary bez obrysů, max cca 6 prvků.
4. Styl: ploché barvy, bez obrysových čar kolem hlavy, bez `<text>`, bez externích obrázků, fontů, `<script>` a filtrů. Tmavé prvky (oči, nozdry) v `#2a2230`. Výsledek kolem 4–6 kB.
5. Odstraň z kopie Pepíkův znak (hvězdu) a mašli, pokud je nový kůň nemá mít.

## 3. Data

Přidej objekt **na konec** pole `horses` v `src/data/horses.ts` ve stejném formátu jako ostatní.
`podklady/kone.json` ani nic jiného v `podklady/` neupravuj (pravidlo z `CLAUDE.md`).

## 4. Kontrola

1. `npm run build` a `npm test` musí projít. Test v `src/data/horses.test.ts` hlídá unikátní `id`, délku bia, počet zájmů a existenci obrázku.
2. Podívej se na obrázek ve vestavěném prohlížeči (otevři SVG soubor, nebo appku a odklikej se na nového koně) a udělej screenshot.
   Hlídej: nic nepřetéká přes hlavu, doplněk sedí na hlavě, oči jsou vidět a kůň vypadá jako z jedné sady s ostatními.
   Když něco nesedí, oprav a podívej se znovu.
3. Uživatelce ukaž screenshot a vypiš profil: jméno, věk, plemeno, bio a zájmy.
4. Navrhni commit `Přidej koně <Jméno>`, ale sama necommituj, dokud o to nepožádá.
