import type { SesionColegio } from "../auth/auth.api";
import { PanelLayout } from "./PanelLayout";

type PanelPageProps = {
  usuario: SesionColegio["usuario"];
  onLogout: () => void;
};

export function PanelPage({ usuario, onLogout }: PanelPageProps) {
  return (
    <PanelLayout nombreUsuario={usuario.nombre.trim()} onLogout={onLogout}>
      <section className="mx-auto max-w-5xl rounded-2xl border border-line bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Hola, {usuario.nombre.trim()}</h1>
      </section>
    </PanelLayout>
  );
}
