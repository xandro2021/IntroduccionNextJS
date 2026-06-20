// components/horarios/FormularioHorario.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormularioHorario({
  horario,
}: {
  horario?: any;
}) {
  const router = useRouter();

  const [dia, setDia] = useState(
    horario?.dia || ""
  );

  const [hora, setHora] = useState(
    horario?.hora || ""
  );

  async function guardar(e: React.FormEvent) {
    e.preventDefault();

    if (horario) {
      await fetch(`/api/horarios/${horario._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dia,
          hora,
        }),
      });
    } else {
      await fetch("/api/horarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dia,
          hora,
        }),
      });
    }

    router.push("/horarios");
    router.refresh();
  }

  return (
    <form onSubmit={guardar}>
      <div className="mb-3">
        <label className="form-label">
          Día
        </label>

        <input
          className="form-control"
          value={dia}
          onChange={(e) =>
            setDia(e.target.value)
          }
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">
          Hora
        </label>

        <input
          type="time"
          className="form-control"
          value={hora}
          onChange={(e) =>
            setHora(e.target.value)
          }
          required
        />
      </div>

      <button className="btn btn-success">
        Guardar
      </button>
    </form>
  );
}
