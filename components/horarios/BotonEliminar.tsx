// components/horarios/BotonEliminar.tsx
"use client";

import { useRouter } from "next/navigation";

export default function BotonEliminar({
  id,
}: {
  id: string;
}) {
  const router = useRouter();

  async function eliminar() {
    if (!confirm("¿Eliminar horario?")) {
      return;
    }

    await fetch(`/api/horarios/${id}`, {
      method: "DELETE",
    });

    router.refresh();
  }

  return (
    <button
      onClick={eliminar}
      className="btn btn-danger btn-sm"
    >
      Eliminar
    </button>
  );
}
