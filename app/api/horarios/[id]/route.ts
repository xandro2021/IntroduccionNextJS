// api/horarios/[id]/route.ts
import { NextResponse } from "next/server";
import { conectarDB } from "@/lib/mongodb";
import Horario from "@/models/Horario";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await conectarDB();

  const { id } = await params;

  const horario = await Horario.findById(id);

  return NextResponse.json(horario);
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await conectarDB();

  const { id } = await params;

  const body = await req.json();

  const horario = await Horario.findByIdAndUpdate(
    id,
    body,
    { new: true }
  );

  return NextResponse.json(horario);
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await conectarDB();

  const { id } = await params;

  await Horario.findByIdAndDelete(id);

  return NextResponse.json({
    mensaje: "Horario eliminado",
  });
}
