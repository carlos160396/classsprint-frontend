import { useState, type FormEvent } from "react";
const inputStyles =
  "mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function LoginPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("La conexión con el servidor está pendiente.");
  }
  return (
    <main className="grid min-h-dvh place-items-center bg-slate-50 p-5 text-slate-900">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.14)] sm:p-8">
        <p className="font-semibold text-blue-700">ClassSprint</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Iniciar sesión</h1>
        <p className="mt-2 text-sm text-slate-600">
          Bienvenido a ClassSprint. Ingresa con tu cuenta para acceder a tu
          colegio.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className={inputStyles}
            />
          </div>

          <button
            type="submit"
            className="min-h-11 w-full cursor-pointer rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold tracking-wide text-white shadow-md shadow-blue-700/35 transition-[background-color,box-shadow,transform] duration-150 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/35 active:translate-y-px active:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none"
          >
            Entrar
          </button>

          <p role="status" className="text-sm text-slate-600">
            {message}
          </p>
        </form>
      </section>
    </main>
  );
}
