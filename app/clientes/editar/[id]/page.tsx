// app/clientes/editar/[id]/page.tsx
import FormularioCliente from "@/components/clientes/FormularioCliente";

import Cliente from "@/models/Cliente";
import { conectarDB } from "@/lib/mongodb";

import { actualizarCliente } from "../../actions";

export default async function EditarClientePage({
    params,
}: {
    params: { id: string };
}) {

    await conectarDB();

    const cliente = await Cliente.findById(
        params.id
    ).populate("horario");

    const action = actualizarCliente.bind(
        null,
        params.id
    );

    return (
        <section className="container py-5">
            <h1>Editar Cliente</h1>

            <FormularioCliente
                cliente={cliente}
                action={action}
            />
        </section>
    );
}
