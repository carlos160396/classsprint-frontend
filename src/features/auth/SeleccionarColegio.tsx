type Colegio = {
  id: string;
  nombre: string;
};

type SeleccionarColegioProps = {
  colegios: Colegio[];
  isSubmitting: boolean;
  onSelect: (colegioId: string) => void;
  onBack: () => void;
};

export function SeleccionarColegio({
  colegios,
  isSubmitting,
  onSelect,
  onBack,
}: SeleccionarColegioProps) {
  return (
    <div className="mt-6">
      <h1
        id="login-title"
        className="text-2xl font-bold tracking-tight sm:text-3xl"
      >
        Selecciona tu colegio
      </h1>
      <p className="mt-2 text-sm text-muted">¿A qué colegio quieres entrar?</p>

      <ul className="mt-5 space-y-2" aria-busy={isSubmitting}>
        {colegios.map((colegio) => (
          <li key={colegio.id}>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onSelect(colegio.id)}
              className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-left font-semibold hover:border-brand hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 cursor-pointer"
            >
              <span className="min-w-0 wrap-break-word">{colegio.nombre}</span>
              <span aria-hidden="true" className="shrink-0 text-brand">
                →
              </span>
            </button>
          </li>
        ))}
      </ul>

      {isSubmitting && (
        <p role="status" className="mt-3 text-sm text-muted">
          Entrando al colegio…
        </p>
      )}

      <button
        type="button"
        disabled={isSubmitting}
        onClick={onBack}
        className="mt-3 min-h-11 rounded-lg px-2 text-sm font-semibold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-60 cursor-pointer"
      >
        Volver al inicio de sesión
      </button>
    </div>
  );
}
