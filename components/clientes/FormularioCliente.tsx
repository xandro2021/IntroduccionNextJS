// components/clientes/FormularioCliente.tsx
import Horario from "@/models/Horario";
import { conectarDB } from "@/lib/mongodb";

export default async function FormularioCliente({
    cliente,
    action,
}: {
    cliente?: any;
    action: any;
}) {
    await conectarDB();

    const horarios = await Horario.find().lean();

    return (
        <form action={action}>
            <div className="mb-3">
                <label>
                    Nombre
                </label>

                <input
                    name="nombre"
                    defaultValue={cliente?.nombre}
                    className="form-control"
                    required
                />
            </div>

            <div className="mb-3">
                <label>
                    Horario
                </label>

                <select
                    name="horario"
                    defaultValue={cliente?.horario?._id}
                    className="form-select"
                    required
                >
                    <option value="">
                        Seleccione
                    </option>

                    {horarios.map((h: any) => (
                        <option
                            key={h._id}
                            value={h._id}
                        >
                            {h.dia} - {h.hora}
                        </option>
                    ))}
                </select>
            </div>

            <button className="btn btn-success">
                Guardar
            </button>
        </form>
    );
}
