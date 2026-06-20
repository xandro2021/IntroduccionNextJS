// app/clientes/page.tsx
import Link from "next/link";

import Cliente from "@/models/Cliente";
import { conectarDB } from "@/lib/mongodb";

import { eliminarCliente } from "./actions";

export default async function ClientesPage() {
    await conectarDB();

    const clientes = await Cliente.find()
        .populate("horario")
        .lean();

    return (
        <section className="container py-5">
            <div className="d-flex justify-content-between mb-4">
                <h1>Clientes</h1>

                <Link
                    href="/clientes/nuevo"
                    className="btn btn-primary h-50"
                >
                    Nuevo Cliente
                </Link>
            </div>

            <table className="table">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Horario</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {clientes.map((c: any) => (
                        <tr key={c._id}>
                            <td>{c.nombre}</td>

                            <td>
                                {c.horario.dia} {c.horario.hora}
                            </td>

                            <td className="d-flex gap-2">
                                <Link
                                    href={`/clientes/editar/${c._id}`}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Editar
                                </Link>

                                <form action={eliminarCliente}>
                                    <input
                                        type="hidden"
                                        name="id"
                                        value={c._id.toString()}
                                    />

                                    <button className="btn btn-danger btn-sm">
                                        Eliminar
                                    </button>
                                </form>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
