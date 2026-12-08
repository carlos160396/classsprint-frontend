import { useEffect, useState } from "react";
import { LoginPage } from "./features/auth/LoginPage";
import {
  verificarSesionColegio,
  type SesionColegio,
} from "./features/auth/auth.api";
import { PanelPage } from "./features/panel/PanelPage";

export default function App() {
  // App guarda la sesión porque tanto el login como el panel dependen de ella.
  const [sesion, setSesion] = useState<SesionColegio | null>(null);

  useEffect(() => {
    //Solo consultamos el perfil cuando ya tenemos una sesion
    if (sesion === null) return;

    const controller = new AbortController();

    void verificarSesionColegio(sesion.access_token, controller.signal)
      .then((esValida) => {
        if (!controller.signal.aborted && !esValida) {
          setSesion(null);
        }
      })
      .catch((error: unknown) => {
        //Una falla de conexión no es lo mismo que un 401
        if (!controller.signal.aborted) {
          console.error("No se pudo verificar la sesión del colegio", error);
        }
      });

    //Cancela la petición si cerramos sesión o cambia la sesión actual.
    return () => controller.abort();
  }, [sesion]);

  if (sesion === null) {
    return <LoginPage onSession={setSesion} />;
  }

  return (
    <PanelPage usuario={sesion.usuario} onLogout={() => setSesion(null)} />
  );
}
