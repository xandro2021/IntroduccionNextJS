/* app/horarios/nuevo/page.tsx */
import FormularioHorario from "@/components/horarios/FormularioHorario";

export default function NuevoHorarioPage() {
  return (
    <section className="container py-5">
      <h1>Nuevo Horario</h1>

      <FormularioHorario />
    </section>
  );
}
