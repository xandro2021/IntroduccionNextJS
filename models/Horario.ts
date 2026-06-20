// models/Horario.ts
import mongoose, { Schema, model, models } from "mongoose";

const HorarioSchema = new Schema(
  {
    dia: {
      type: String,
      required: true,
    },
    hora: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default models.Horario || model("Horario", HorarioSchema);
