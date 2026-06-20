// app/clientes/nuevo/page.tsx
import FormularioCliente from "@/components/clientes/FormularioCliente";

import { crearCliente } from "../actions";

export default function NuevoClientePage() {
    return (
        <section className="container py-5">
            <h1>Nuevo Cliente</h1>

            <FormularioCliente
                action={crearCliente}
            />
        </section>
    );
}
