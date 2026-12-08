type LoginCredenciales = {
  email: string;
  password: string;
};

export async function loginColegio(
  credentials: LoginCredenciales,
): Promise<SeleccionPendiente | SesionColegio> {
  const response = await fetch("/auth/colegio/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  }).catch(() => {
    throw new Error("No se pudo conectar con el servidor");
  });

  if (response.status === 401) {
    throw new Error("Revisar tu correo y contraseña");
  }

  if (!response.ok) {
    throw new Error(`No se pudo iniciar sesión (${response.status})`);
  }

  const respuesta: unknown = await response.json();

  if (requiereSeleccion(respuesta)) {
    return respuesta;
  }

  return leerSesionColegio(respuesta);
}

export type SeleccionPendiente = {
  requiereSeleccion: true;
  tokenSeleccion: string;
  colegios: { id: string; nombre: string }[];
};

export function requiereSeleccion(
  respuesta: unknown,
): respuesta is SeleccionPendiente {
  return (
    typeof respuesta === "object" &&
    respuesta !== null &&
    "requiereSeleccion" in respuesta &&
    respuesta.requiereSeleccion === true &&
    "tokenSeleccion" in respuesta &&
    typeof respuesta.tokenSeleccion === "string" &&
    "colegios" in respuesta &&
    Array.isArray(respuesta.colegios) &&
    respuesta.colegios.length > 0 &&
    respuesta.colegios.every(
      (colegio: unknown) =>
        typeof colegio === "object" &&
        colegio !== null &&
        "id" in colegio &&
        typeof colegio.id === "string" &&
        "nombre" in colegio &&
        typeof colegio.nombre === "string",
    )
  );
}

export async function seleccionarColegio(
  tokenSeleccion: string,
  colegioId: string,
): Promise<SesionColegio> {
  const response = await fetch("/auth/colegio/seleccionar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tokenSeleccion, colegioId }),
  });

  if (response.status === 401) {
    throw new Error(
      "La selección expiró o ya no es válida. Vuelve a iniciar sesión.",
    );
  }

  if (!response.ok) {
    throw new Error(`No se pudo seleccionar el colegio (${response.status}).`);
  }

  return leerSesionColegio(await response.json());
}

export type SesionColegio = {
  requiereSeleccion: false;
  access_token: string;
  usuario: {
    id: string;
    colegioId: string;
    nombre: string;
    email: string;
    roles: string[];
  };
};

function leerSesionColegio(respuesta: unknown): SesionColegio {
  if (
    typeof respuesta === "object" &&
    respuesta !== null &&
    "requiereSeleccion" in respuesta &&
    respuesta.requiereSeleccion === false &&
    "access_token" in respuesta &&
    typeof respuesta.access_token === "string" &&
    respuesta.access_token.length > 0 &&
    "usuario" in respuesta
  ) {
    const { usuario } = respuesta;

    if (
      typeof usuario === "object" &&
      usuario !== null &&
      "id" in usuario &&
      typeof usuario.id === "string" &&
      "colegioId" in usuario &&
      typeof usuario.colegioId === "string" &&
      "nombre" in usuario &&
      typeof usuario.nombre === "string" &&
      "email" in usuario &&
      typeof usuario.email === "string" &&
      "roles" in usuario &&
      Array.isArray(usuario.roles) &&
      usuario.roles.every((rol: unknown) => typeof rol === "string")
    ) {
      return {
        requiereSeleccion: false,
        access_token: respuesta.access_token,
        usuario: {
          id: usuario.id,
          colegioId: usuario.colegioId,
          nombre: usuario.nombre,
          email: usuario.email,
          roles: usuario.roles,
        },
      };
    }
  }

  throw new Error("El servidor devolvió una sesión con formato inesperado.");
}

export async function verificarSesionColegio(
  accessToken: string,
  signal: AbortSignal,
): Promise<boolean> {
  const response = await fetch("/auth/colegio/me", {
    // El guard de NestJS lee el token del encabezado Authorization.
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    signal,
  });

  if (response.status === 401) {
    return false;
  }

  if (!response.ok) {
    throw new Error(`No se pudo verificar la sesión (${response.status}).`);
  }

  return true;
}
