import mongoose from "mongoose";
import { USUARIOS_COLLECTION_NAME } from "./user.model.js";
import { ESPACIOS_TRABAJO_COLLECTION_NAME } from "./espacioTrabajo.model.js";


const membresiaSchema = new mongoose.Schema({
    rol: {
        type: String,
        enum: ['usuario', 'administrador', 'dueño'],
        required: true,
        default: 'usuario'
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    },
    fk_id_usuario: {
        ref: USUARIOS_COLLECTION_NAME,
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    fk_id_espacio_trabajo: {
        ref: ESPACIOS_TRABAJO_COLLECTION_NAME,
        type: mongoose.Schema.Types.ObjectId,
        required: true
    }
})

export const MEMBRESIAS_COLLECTION_NAME = 'membresias'

/* Indices que usan las agregaciones de espacios de trabajo:
   - fk_id_usuario para filtrar las membresias del usuario
   - fk_id_espacio_trabajo para contar los miembros de cada espacio */
membresiaSchema.index({ fk_id_usuario: 1 })
membresiaSchema.index({ fk_id_espacio_trabajo: 1 })

const Membresia = mongoose.model(MEMBRESIAS_COLLECTION_NAME, membresiaSchema)

export default Membresia