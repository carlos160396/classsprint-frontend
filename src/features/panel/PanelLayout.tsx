import { useRef, type ReactNode } from "react";
import "./PanelLayout.css";

type PanelLayoutProps = {
  children: ReactNode;
  nombreUsuario: string;
  onLogout: () => void;
};

const iconButton =
  "grid size-11 cursor-pointer place-items-center rounded-lg text-ink hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const logoutButton =
  "min-h-11 w-full cursor-pointer rounded-xl border border-line px-3 text-sm font-semibold text-brand hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function PanelLayout({
  children,
  nombreUsuario,
  onLogout,
}: PanelLayoutProps) {
  // La referencia permite abrir y cerrar el diálogo desde los botones.
  const menuRef = useRef<HTMLDialogElement>(null);
  const inicial = nombreUsuario.trim().charAt(0).toUpperCase() || "U";

  function cerrarMenu() {
    const menu = menuRef.current;

    if (!menu?.open || menu.hasAttribute("data-cerrando")) return;

    // Conserva el diálogo abierto mientras se reproduce la salida.
    menu.setAttribute("data-cerrando", "");
  }

  function cerrarSesion() {
    menuRef.current?.close();
    onLogout();
  }

  return (
    <div className="min-h-dvh bg-paper font-sans text-ink md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="relative z-10 hidden flex-col border-r border-line bg-white p-6 shadow-sidebar md:flex">
        <p className="text-xl font-bold tracking-tight text-brand">
          ClassSprint
        </p>

        <p className="mt-7 rounded-xl bg-brand/8 px-3 py-2.5 text-sm font-semibold text-brand">
          Inicio
        </p>

        <div className="mt-auto pt-6">
          <button type="button" onClick={cerrarSesion} className={logoutButton}>
            Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="mx-4 mt-4 grid grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] items-center gap-2 rounded-xl border border-line bg-white px-2 py-1.5 shadow-sidebar md:hidden">
          <button
            type="button"
            aria-label="Abrir menú"
            aria-haspopup="dialog"
            aria-controls="menu-movil"
            onClick={() => menuRef.current?.showModal()}
            className={iconButton}
          >
            <span aria-hidden="true" className="text-xl leading-none">
              ☰
            </span>
          </button>

          <p className="truncate text-center font-bold tracking-tight text-brand">
            ClassSprint
          </p>

          <span
            title={nombreUsuario}
            className="grid size-9 place-items-center justify-self-center rounded-full bg-brand/10 text-sm font-bold text-brand"
          >
            <span aria-hidden="true">{inicial}</span>
            <span className="sr-only">{nombreUsuario}</span>
          </span>
        </header>

        <main className="min-w-0 px-4 py-6 sm:px-6 md:p-8">{children}</main>
      </div>

      <dialog
        ref={menuRef}
        id="menu-movil"
        aria-labelledby="titulo-menu-movil"
        // Un toque en el fondo llega al diálogo. Los controles de dentro
        // tienen su propio target y pueden usarse sin cerrar el menú.
        onClick={(event) => {
          if (event.target === event.currentTarget) cerrarMenu();
        }}
        onCancel={(event) => {
          // Intercepta Escape para que también se vea la animación.
          event.preventDefault();
          cerrarMenu();
        }}
        onAnimationEnd={(event) => {
          if (
            event.target !== event.currentTarget ||
            event.animationName !== "menu-salir"
          ) {
            return;
          }

          event.currentTarget.close();
          event.currentTarget.removeAttribute("data-cerrando");
        }}
        className="menu-movil inset-y-0 left-0 right-auto m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-white p-0 text-ink shadow-sidebar"
      >
        <div className="flex h-full flex-col overflow-hidden px-5 py-4">
          <header className="flex shrink-0 items-center justify-between gap-3">
            <h2
              id="titulo-menu-movil"
              className="text-lg font-bold tracking-tight text-brand"
            >
              ClassSprint
            </h2>

            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={cerrarMenu}
              className={iconButton}
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                ×
              </span>
            </button>
          </header>

          <nav
            aria-label="Navegación del panel"
            className="mt-5 min-h-0 flex-1 overflow-y-auto"
          >
            <button
              type="button"
              aria-current="page"
              onClick={() => menuRef.current?.close()}
              className="min-h-11 w-full rounded-xl bg-brand/8 px-3 text-left text-sm font-semibold text-brand focus-visible:outline-2 focus-visible:outline-brand"
            >
              Inicio
            </button>
          </nav>

          <div className="mt-auto pt-6">
            <button
              type="button"
              onClick={cerrarSesion}
              className={logoutButton}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
