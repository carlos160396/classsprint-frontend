type LoginCredenciales = {
  email: string;
  password: string;
};

export async function loginColegio(
  credentials: LoginCredenciales,
): Promise<unknown> {
  const response = await fetch("auth/colegio/login", {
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

  return response.json();
}
