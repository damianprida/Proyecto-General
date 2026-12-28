import mongoose from "mongoose";
import EspacioTrabajo from "../model/espacioTrabajo.model.js";
import Membresia from "../model/membresias.model.js";


export async function crearEspacio (titulo, descripcion){
    return await EspacioTrabajo.create({
        titulo: titulo,
        descripcion: descripcion
    })
}

export async function actualizarEspacioPorId (espacio_id, datos_actualizados){
    return await EspacioTrabajo.findByIdAndUpdate(
        espacio_id,
        datos_actualizados,
        { returnDocument: 'after'})
}

export async function eliminarEspacioPorId (espacio_id){
    await EspacioTrabajo.findByIdAndDelete(espacio_id)
}

export async function buscarEspacioPorId(espacio_id){
    return await EspacioTrabajo.findById(espacio_id)
}

export async function obtenerEspacios(){
    return await EspacioTrabajo.find()
}

export async function buscarEspaciosPorIds(ids_espacios){
    return await EspacioTrabajo.find({ _id: { $in: ids_espacios } })
}

/* Una sola query de agregacion: los espacios de trabajo a los que
   pertenece el usuario, con la cantidad de miembros de cada uno.
   El conteo de membresias lo hace la base de datos ($lookup + $count),
   asi no hay que trae las membresias y contarlas desde la aplicacion. */
export async function obtenerEspaciosDeUsuarioConCantidadMiembros(id_usuario){
    const coleccion_espacios = EspacioTrabajo.collection.name
    const coleccion_membresias = Membresia.collection.name

    /* aggregate no pasa por el casting de mongoose: convertimos a ObjectId */
    const usuario_object_id = new mongoose.Types.ObjectId(String(id_usuario))

    return await Membresia.aggregate([
        /* 1) membresias del usuario -> espacios a los que pertenece */
        {
            $match: {
                fk_id_usuario: usuario_object_id
            }
        },
        {
            $group: {
                _id: '$fk_id_espacio_trabajo',
                /* rol que tengo yo en ese espacio */
                rol: { $first: '$rol' }
            }
        },
        /* 2) por cada espacio, la db cuenta todas sus membresias */
        {
            $lookup: {
                from: coleccion_membresias,
                let: { espacio_id: '$_id' },
                pipeline: [
                    {
                        $match: {
                            $expr: { $eq: ['$fk_id_espacio_trabajo', '$$espacio_id'] }
                        }
                    },
                    { $count: 'total' }
                ],
                as: 'conteo_miembros'
            }
        },
        {
            $addFields: {
                cantidad_miembros: { $ifNull: [{ $first: '$conteo_miembros.total' }, 0] }
            }
        },
        /* 3) datos del espacio de trabajo */
        {
            $lookup: {
                from: coleccion_espacios,
                localField: '_id',
                foreignField: '_id',
                as: 'espacio'
            }
        },
        { $unwind: '$espacio' },
        {
            $project: {
                _id: 0,
                id: '$_id',
                nombre: '$espacio.titulo',
                descripcion: '$espacio.descripcion',
                fecha_creacion: '$espacio.fecha_creacion',
                rol: 1,
                cantidad_miembros: 1
            }
        },
        { $sort: { nombre: 1 } }
    ])
}