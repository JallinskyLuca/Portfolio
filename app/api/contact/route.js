// The portfolio uses direct contact links. This legacy endpoint must never
// acknowledge a message it cannot deliver, nor read or retain its contents.
export async function POST() {
  return Response.json(
    { success: false, message: "Este formulario ya no está disponible. Usá los enlaces de contacto del portfolio." },
    { status: 410, headers: { "Cache-Control": "no-store" } },
  );
}
