import { crearMembresia } from "../repository/membresia.repository.js"
import {
    crearEspacio as crearEspacioRepository,
    obtenerEspaciosDeUsuarioConCantidadMiembros
} from "../repository/espacioTrabajo.repository.js"
import { buscarUsuarioPorId } from "../repository/user.repository.js"
import ServerError from "../utils/serverError.utils.js"
import { validarStringRequerido } from "../utils/validation.utils.js"

class WorkspaceController {
    constructor() {
        this.crearEspacio = this.crearEspacio.bind(this)
        this.listarEspacios = this.listarEspacios.bind(this)
    }

    async crearEspacio(request, response) {
        const { title, description } = request.body || {};

        /* Solo un usuario con el correo verificado (a traves del enlace
           enviado por email) puede crear espacios de trabajo. Se consulta
           la base y no el token para reflejar el estado actual del usuario. */
        const usuario = await buscarUsuarioPorId(request.user.id)
        if (!usuario) {
            throw new ServerError("Usuario no encontrado", 404)
        }
        if (!usuario.email_verificado) {
            throw new ServerError(
                "Debes verificar tu correo electrónico antes de crear un espacio de trabajo",
                403
            )
        }

        if (!validarStringRequerido(title)) {
            throw new ServerError("El campo title es requerido", 400)
        }

        const espacioCreado = await crearEspacioRepository(
            title.trim(),
            description
        );

        await crearMembresia(
            "dueño",
            request.user.id,
            espacioCreado._id
        );

        return response.status(201).json({
            ok: true,
            message: "Espacio de trabajo creado correctamente",
            data: {
                espacio: espacioCreado
            }
        });
    }

    /* Lista los espacios de trabajo a los que pertenece el cliente
        logueado, con la cantidad de miembros de cada uno.
       Todo sale de una sola query de agregacion */
    async listarEspacios(request, response) {
        const espacios_del_usuario = await obtenerEspaciosDeUsuarioConCantidadMiembros(
            request.user.id
        )

        return response.status(200).json({
            ok: true,
            message: espacios_del_usuario.length === 0
                ? "No tenes espacios de trabajo todavia"
                : "Espacios de trabajo obtenidos correctamente",
            data: {
                espacios: espacios_del_usuario
            }
        });
    }
}

const workspaceController = new WorkspaceController()
export default workspaceController