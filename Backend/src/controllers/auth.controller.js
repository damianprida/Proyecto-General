import ENVIRONMENT from "../config/environment.config.js"
import { buscarUsuarioPorEmail, buscarUsuarioPorId, crearUsuario, actualizarUsuarioPorId } from "../repository/user.repository.js"
import { enviarEmailDeVerificacion, enviarEmailDeRecuperacion } from "../services/auth.service.js"
import ServerError from "../utils/serverError.utils.js"
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { validarEmail, validarStringRequerido } from "../utils/validation.utils.js"

class AuthController {
    constructor() {
        this.register = this.register.bind(this)
        this.login = this.login.bind(this)
        this.verifyEmail = this.verifyEmail.bind(this)
        this.resendVerificationEmail = this.resendVerificationEmail.bind(this)
        this.forgotPassword = this.forgotPassword.bind(this)
        this.resetPassword = this.resetPassword.bind(this)
    }

    async register(request, response) {
        const {name, email, password} = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError("El campo email es requerido", 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }
        if (!validarStringRequerido(name)) {
            throw new ServerError("El campo name es requerido", 400)
        }
        if (!validarStringRequerido(password)) {
            throw new ServerError("El campo password es requerido", 400)
        }

        const emailNormalizado = email.trim().toLowerCase()
        const nombreNormalizado = name.trim()

        const usuarioExistente = await buscarUsuarioPorEmail(emailNormalizado)
        if (usuarioExistente) {
            throw new ServerError("Ya existe un usuario con ese email", 409)
        }

        const contraseniaEncriptada = await bcrypt.hash(password, 12)
        const usuarioCreado = await crearUsuario(nombreNormalizado, emailNormalizado, contraseniaEncriptada)

        // El envio no bloquea la respuesta: si falla, el usuario igual queda creado
        enviarEmailDeVerificacion(usuarioCreado).catch(error => {
            console.log("ERROR AL ENVIAR EL MAIL DE VERIFICACION", error.message)
        })

        return response.status(201).json({
            ok: true,
            message: "Usuario creado correctamente",
            data: {
                user_created: {
                    id: usuarioCreado._id,
                    nombre: usuarioCreado.nombre,
                    email: usuarioCreado.email
                },
                id_created: usuarioCreado._id
            }
        })
    }

    async login(request, response) {
        const {email, password} = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError("El campo email es requerido", 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }
        if (!validarStringRequerido(password)) {
            throw new ServerError("El campo password es requerido", 400)
        }

        const emailNormalizadoLogin = email.trim().toLowerCase()
        const usuario = await buscarUsuarioPorEmail(emailNormalizadoLogin)
        if (!usuario) {
            throw new ServerError("Mail o contraseña incorrecta", 401)
        }

        const esLaContraseniaCorrecta = await bcrypt.compare(password, usuario.password)
        if (!esLaContraseniaCorrecta) {
            throw new ServerError("Mail o contraseña incorrecta", 401)
        }

        const datos_sesion = {
            email: usuario.email,
            nombre: usuario.nombre,
            fecha_creacion: usuario.fecha_creacion,
            email_verificado: usuario.email_verificado,
            id: usuario._id
        }

        const access_token = jwt.sign(
            datos_sesion,
            ENVIRONMENT.JWT_SECRET_KEY,
            { expiresIn: '1h' }
        )

        return response.status(200).json({
            ok: true,
            message: "Sesion iniciada con exito",
            data: {
                access_token
            }
        })
    }

    async verifyEmail(request, response) {
        const { token } = request.params

        let datos_verificacion
        try {
            datos_verificacion = jwt.verify(token, ENVIRONMENT.JWT_SECRET_KEY)
        } catch {
            throw new ServerError("Token de verificacion invalido o expirado", 400)
        }

        // Un token de otro tipo (por ejemplo, recuperacion) no sirve para
        // verificar el correo. Se admite sin `tipo` por enlaces ya enviados
        // antes de agregar el claim, siempre que coincida con el guardado.
        if (datos_verificacion.tipo && datos_verificacion.tipo !== "verificacion") {
            throw new ServerError("Token de verificacion invalido o expirado", 400)
        }

        const usuario = await buscarUsuarioPorId(datos_verificacion.id)
        if (!usuario) {
            throw new ServerError("Usuario no encontrado", 404)
        }

        // Tiene que ser el ultimo enlace enviado por email al usuario
        if (!usuario.token_verificacion || usuario.token_verificacion !== token) {
            throw new ServerError("El enlace de verificacion no es valido o fue reemplazado por uno mas reciente", 400)
        }

        await actualizarUsuarioPorId(
            usuario._id,
            { email_verificado: true }
        )

        return response.status(200).json({
            ok: true,
            message: "Email verificado correctamente"
        })
    }

    /* Reenvia el mail de verificacion a un usuario que todavía no verifico su correo.
        Si el email no existe o ya esta verificado, responde exactamente lo mismo
       para no revelar si esa direccion esta registrada en la plataforma */
    async resendVerificationEmail(request, response) {
        const { email } = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError("El campo email es requerido", 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }

        const emailNormalizado = email.trim().toLowerCase()
        const usuario = await buscarUsuarioPorEmail(emailNormalizado)

        if (usuario && !usuario.email_verificado) {
            // El envio no bloquea la respuesta: el usuario recibe el mismo mensaje
            // aunque el mailero falle
            await enviarEmailDeVerificacion(usuario).catch(error => {
                console.log("ERROR AL ENVIAR EL MAIL DE VERIFICACION", error.message)
            })
        }

        return response.status(200).json({
            ok: true,
            message: "Te enviaremos un correo electronico con los pasos para verificar tu cuenta"
        })
    }

    /* Recupero de contraseña paso 1: recibe el mail, valida y manda el
       correo con el enlace para crear una contraseña nueva.
       Siempre responde 200 con el mismo mensaje, exista o no ese mail
       en la base, para no revelar que direcciones estan registradas */
    async forgotPassword(request, response) {
        const { email } = request.body || {}

        if (!validarStringRequerido(email)) {
            throw new ServerError("El campo email es requerido", 400)
        }
        if (!validarEmail(email)) {
            throw new ServerError("El campo email debe tener un formato valido", 400)
        }

        const emailNormalizado = email.trim().toLowerCase()
        const usuario = await buscarUsuarioPorEmail(emailNormalizado)

        if (usuario) {
            // El envio no bloquea la respuesta: el usuario recibe el mismo
            // mensaje aunque el mailero falle
            await enviarEmailDeRecuperacion(usuario).catch(error => {
                console.log("ERROR AL ENVIAR EL MAIL DE RECUPERACION", error.message)
            })
        }

        return response.status(200).json({
            ok: true,
            message: "Si ese correo está registrado, te enviaremos un enlace para restablecer tu contraseña"
        })
    }

    /* Recupero de contraseña paso 2: recibe el token de la URL y la
       contraseña nueva en el body, y actualiza el password del usuario */
    async resetPassword(request, response) {
        const { resetToken } = request.params
        const { password } = request.body || {}

        if (!validarStringRequerido(password)) {
            throw new ServerError("El campo password es requerido", 400)
        }
        if (password.trim().length < 8) {
            throw new ServerError("La contraseña debe tener al menos 8 caracteres", 400)
        }

        // jwt.verify valida la firma y el vencimiento (lanza si expiró)
        let datos_recuperacion
        try {
            datos_recuperacion = jwt.verify(resetToken, ENVIRONMENT.JWT_SECRET_KEY)
        } catch {
            throw new ServerError("El enlace de recuperación es inválido o expiró", 400)
        }

        // Un token de verificacion de correo no sirve para cambiar la contraseña
        if (datos_recuperacion.tipo !== "recuperacion") {
            throw new ServerError("El enlace de recuperación es inválido", 400)
        }

        const usuario = await buscarUsuarioPorId(datos_recuperacion.id)
        if (!usuario) {
            throw new ServerError("Usuario no encontrado", 404)
        }

        // Uso unico: el token tiene que seguir siendo el vigente en el usuario
        // (jwt.verify solo chequea firma y vencimiento, no si ya se uso)
        if (!usuario.token_recuperacion || usuario.token_recuperacion !== resetToken) {
            throw new ServerError("El enlace de recuperación ya fue usado o no es válido", 400)
        }

        const contraseniaEncriptada = await bcrypt.hash(password, 12)

        // Se limpia el token: el enlace solo puede usarse una vez
        await actualizarUsuarioPorId(usuario._id, {
            password: contraseniaEncriptada,
            token_recuperacion: null
        })

        return response.status(200).json({
            ok: true,
            message: "Contraseña actualizada correctamente"
        })
    }
}

const authController = new AuthController()
export default authController
