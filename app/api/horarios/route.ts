// app/api/horarios/route.ts
import { NextResponse } from "next/server";
import { conectarDB } from "@/lib/mongodb";
import Horario from "@/models/Horario";

export async function GET() {
  await conectarDB();

  const horarios = await Horario.find().sort({
    dia: 1,
    hora: 1,
  });

  return NextResponse.json(horarios);
}

export async function POST(req: Request) {
  await conectarDB();

  const body = await req.json();

  const horario = await Horario.create({
    dia: body.dia,
    hora: body.hora,
  });

  return NextResponse.json(horario);
}
