type AppHeaderProps = {
  matchCount: number;
};

export function AppHeader({ matchCount }: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-3 px-5 pt-4 pb-2 short:pt-3">
      <h1 className="flex items-center gap-2 font-display text-3xl leading-none text-carrot-600">
        <span aria-hidden="true">🐴</span>
        Koníček
      </h1>
      <p
        className="flex items-center gap-1.5 rounded-pill border-2 border-blush-300 bg-cream px-4 py-1.5 text-sm font-extrabold text-blush-600"
        aria-label={`Počet shod: ${matchCount}`}
      >
        <span aria-hidden="true">💘</span>
        Shody ({matchCount})
      </p>
    </header>
  );
}
