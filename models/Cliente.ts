// models/Cliente.ts
import mongoose, {
    Schema,
    model,
    models
} from "mongoose";

const ClienteSchema = new Schema({
    nombre: {
        type: String,
        required: true,
    },

    horario: {
        type: Schema.Types.ObjectId,
        ref: "Horario",
        required: true,
    },
});

export default models.Cliente || model("Cliente", ClienteSchema);
