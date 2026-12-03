import type { Horse } from "../data/horses";
import { formatDistance } from "../lib/format";

type HorseCardProps = {
  horse: Horse;
};

export function HorseCard({ horse }: HorseCardProps) {
  return (
    <article
      className="flex flex-1 flex-col overflow-hidden rounded-card bg-cream shadow-card"
      aria-labelledby={`horse-${horse.id}-name`}
    >
      {/* The frame takes the free height; the absolute image never pushes it
          taller than the screen with its own 3:4 size. When cropped (short
          phones), keep the eyes and smile rather than the ear tips. */}
      <div className="relative min-h-56 flex-1 bg-hay-100">
        <img
          src={horse.photo}
          alt={`${horse.name}, ${horse.breed}`}
          className="absolute inset-0 size-full object-cover object-[center_65%]"
          draggable={false}
        />
      </div>

      <div className="flex flex-col gap-2 px-5 pt-4 pb-5 short:gap-1.5 short:pt-3 short:pb-4">
        <h2
          id={`horse-${horse.id}-name`}
          className="font-display text-4xl leading-none text-ink-900"
        >
          {horse.name}, {horse.age}
        </h2>
        <p className="font-bold text-ink-700">
          {horse.breed} · {formatDistance(horse.distanceKm)}
        </p>
        <p className="text-ink-700 short:line-clamp-2">{horse.bio}</p>
        <ul className="mt-1 flex flex-wrap gap-2" aria-label="Zájmy">
          {horse.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-pill border-2 border-hay-200 px-3 py-0.5 text-sm font-bold text-hay-600"
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
