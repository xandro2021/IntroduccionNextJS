// app/clientes/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import Cliente from "@/models/Cliente";
import { conectarDB } from "@/lib/mongodb";

export async function crearCliente(
    formData: FormData
) {
    await conectarDB();

    const nombre = formData.get("nombre");
    const horario = formData.get("horario");

    await Cliente.create({
        nombre,
        horario,
    });

    revalidatePath("/clientes");
    redirect("/clientes");
}

export async function actualizarCliente(
    id: string,
    formData: FormData
) {
    await conectarDB();

    await Cliente.findByIdAndUpdate(id, {
        nombre: formData.get("nombre"),
        horario: formData.get("horario"),
    });

    revalidatePath("/clientes");
    redirect("/clientes");
}

export async function eliminarCliente(
    formData: FormData
) {
    await conectarDB();

    const id = formData.get("id");

    await Cliente.findByIdAndDelete(id);

    revalidatePath("/clientes");
}
