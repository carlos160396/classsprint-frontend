import { useState, type FormEvent } from "react";
import {
  loginColegio,
  seleccionarColegio,
  type SeleccionPendiente,
  type SesionColegio,
} from "./auth.api";
import { SeleccionarColegio } from "./SeleccionarColegio";

const inputStyles =
  "min-h-12 w-full rounded-xl border border-field bg-white px-3.5 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function LoginBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -left-20 -top-24 size-64 text-decoration sm:-left-16 sm:-top-28 sm:size-[26rem]">
        <div className="absolute inset-0 rounded-full border border-current" />
        <div className="absolute inset-5 rounded-full border border-current" />
        <div className="absolute inset-10 rounded-full border border-current" />

        <div className="absolute -right-3 bottom-5 size-16 rotate-45 rounded-2xl bg-decoration/35 sm:size-28" />
        <div className="absolute -right-10 bottom-16 size-10 rotate-45 rounded-xl border border-current sm:size-16" />
        <div className="absolute bottom-0 right-3 h-9 w-16 bg-[radial-gradient(circle,currentColor_1.4px,transparent_1.4px)] bg-size-[10px_10px] sm:-bottom-8" />
      </div>

      <div className="absolute -bottom-24 -right-24 size-64 text-decoration sm:-bottom-32 sm:-right-12 sm:size-[28rem]">
        <div className="absolute inset-0 rounded-full border border-current" />
        <div className="absolute inset-5 rounded-full border border-current" />
        <div className="absolute inset-10 rounded-full border border-current" />

        <div className="absolute -left-4 top-12 size-16 rotate-45 rounded-2xl bg-decoration/35 sm:size-28" />
        <div className="absolute left-4 top-4 size-10 rotate-45 rounded-xl border border-current sm:size-16" />
        <div className="absolute left-12 top-3 h-9 w-16 -skew-x-30 bg-[repeating-linear-gradient(90deg,currentColor_0_1px,transparent_1px_12px)] sm:top-18" />
      </div>
    </div>
  );
}

type LoginPageProps = {
  onSession: (sesion: SesionColegio) => void;
};

export function LoginPage({ onSession }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [seleccion, setSeleccion] = useState<SeleccionPendiente | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    setMessage("");
    setIsSubmitting(true);

    try {
      const respuesta = await loginColegio({
        email: String(formData.get("email") ?? "").trim(),
        password: String(formData.get("password") ?? ""),
      });

      if (respuesta.requiereSeleccion) {
        setSeleccion(respuesta);
        return;
      }

      onSession(respuesta);

      setMessage("El servidor aceptó tus credenciales.");
    } catch (error) {
      console.log("err", error);

      setMessage(
        error instanceof Error ? error.message : "No se pudo iniciar sesión.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleSelectColegio(colegioId: string) {
    if (!seleccion || isSubmitting) return;

    setMessage("");
    setIsSubmitting(true);

    try {
      const sesion = await seleccionarColegio(
        seleccion.tokenSeleccion,
        colegioId,
      );
      onSession(sesion);
      setMessage("Colegio seleccionado. La apertura del panel está pendiente.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "No se pudo seleccionar el colegio.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative isolate grid min-h-dvh place-items-center bg-paper px-5 py-12 font-sans text-ink sm:py-16">
      <LoginBackground />

      <section
        aria-labelledby="login-title"
        className="relative z-10 w-full max-w-md rounded-[1.25rem] border border-line bg-white px-5 py-8 shadow-[0_14px_40px_-12px_rgb(23_35_59_/_0.32)] sm:px-9 sm:py-10"
      >
        {seleccion ? (
          <>
            <SeleccionarColegio
              colegios={seleccion.colegios.map((colegio) => ({
                ...colegio,
                nombre: colegio.nombre.trim(),
              }))}
              isSubmitting={isSubmitting}
              onSelect={handleSelectColegio}
              onBack={() => {
                setSeleccion(null);
                setMessage("");
                setShowPassword(false);
              }}
            />
            <p role="status" className="text-sm text-muted not-empty:mt-4">
              {message}
            </p>
          </>
        ) : (
          <>
            <header className="text-center">
              <div className="inline-flex items-center gap-2.5 text-2xl font-bold tracking-tight">
                <span
                  aria-hidden="true"
                  className="relative inline-block h-7 w-9"
                >
                  <span className="absolute left-1 top-1 h-5 w-3 -skew-x-36 rounded-sm bg-brand" />
                  <span className="absolute bottom-0 right-1 h-4 w-3 -skew-x-36 rounded-sm bg-accent" />
                </span>
                ClassSprint
              </div>

              <h1
                id="login-title"
                className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                Iniciar sesión
              </h1>
              <p className="mt-2 text-sm text-muted">
                Entra con tu cuenta del colegio
              </p>
            </header>

            <form className="mt-7" onSubmit={handleSubmit}>
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    placeholder="tu.correo@colegio.edu.mx"
                    required
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Contraseña
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      className={`${inputStyles} pr-24`}
                    />
                    <button
                      type="button"
                      aria-controls="password"
                      aria-label={
                        showPassword
                          ? "Ocultar contraseña"
                          : "Mostrar contraseña"
                      }
                      onClick={() => setShowPassword((visible) => !visible)}
                      className="absolute inset-y-0.5 right-1 cursor-pointer rounded-lg px-3 text-sm font-semibold text-brand hover:bg-paper focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      {showPassword ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="min-h-12 w-full cursor-pointer rounded-xl bg-brand px-4 font-semibold text-white shadow-md shadow-brand/25 transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Entrando..." : "Entrar"}
                </button>
              </div>

              <p role="status" className="text-sm text-muted not-empty:mt-4">
                {message}
              </p>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
