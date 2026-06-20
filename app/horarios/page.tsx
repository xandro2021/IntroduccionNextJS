/* app/horarios/page.tsx */
import Link from "next/link";
import BotonEliminar from "@/components/horarios/BotonEliminar";

async function obtenerHorarios() {
    const res = await fetch(
        "http://localhost:3000/api/horarios",
        {
            cache: "no-store",
        },
    );

    return res.json();
}

export default async function HorariosPage() {
    const horarios = await obtenerHorarios();

    return (
        <section className="container py-5">
            <div className="d-flex justify-content-between mb-4">
                <h1>Horarios</h1>

                <Link
                    href="/horarios/nuevo"
                    className="btn btn-primary h-50"
                >
                    Nuevo Horario
                </Link>
            </div>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Día</th>
                        <th>Hora</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {horarios.map((h: any) => (
                        <tr key={h._id}>
                            <td>{h.dia}</td>
                            <td>{h.hora}</td>

                            <td>
                                <Link
                                    href={`/horarios/editar/${h._id}`}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Editar
                                </Link>

                                <BotonEliminar id={h._id} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
