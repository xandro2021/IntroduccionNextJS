/* app/horarios/editar/[id]/page.tsx */
import FormularioHorario from "@/components/horarios/FormularioHorario";

async function obtenerHorario(id: string) {
  const res = await fetch(
    `http://localhost:3000/api/horarios/${id}`,
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function EditarHorarioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const horario = await obtenerHorario(id);

  return (
    <section className="container py-5">
      <h1>Editar Horario</h1>

      <FormularioHorario horario={horario} />
    </section>
  );
}
