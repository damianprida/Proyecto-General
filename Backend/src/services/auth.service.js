import ENVIRONMENT from "../config/environment.config.js";
import mailerTransport from "../config/mailer.config.js";
import { actualizarUsuarioPorId } from "../repository/user.repository.js";
import {
    ADJUNTO_LOGO,
    ASUNTO_EMAIL_VERIFICACION,
    plantillaEmailVerificacion,
    textoEmailVerificacion
} from "../templates/verificationEmail.template.js"
import {
    ASUNTO_EMAIL_RECUPERACION,
    plantillaEmailRecuperacion,
    textoEmailRecuperacion
} from "../templates/resetPasswordEmail.template.js"
import jwt from 'jsonwebtoken'

/* Servicio de autenticacion: concentra la logica de generar y enviar
   el mail de verificacion, para re-utilizarla desde register y desde
   el reenvio de la verificacion (POST /api/auth/resend-verification-email) */

export function generarTokenDeVerificacion(usuario) {
    return jwt.sign(
        {
            email: usuario.email,
            id: usuario._id,
            tipo: "verificacion"
        },
        ENVIRONMENT.JWT_SECRET_KEY,
        { expiresIn: '24h' }
    )
}

/* El enlace del mail apunta al FRONTEND (/email-verified/:verification-token),
   donde una pantalla valida el token contra el backend y muestra el resultado */
export function construirEnlaceDeVerificacion(token_de_verificacion) {
    const url_frontend = ENVIRONMENT.URL_FRONTEND || ENVIRONMENT.URL_BACKEND
    return `${url_frontend}/email-verified/${token_de_verificacion}`
}

/* Genera un token nuevo, lo guarda en el usuario y reenvia el correo
   con el enlace de verificacion */
export async function enviarEmailDeVerificacion(usuario) {
    const token_de_verificacion = generarTokenDeVerificacion(usuario)

    await actualizarUsuarioPorId(
        usuario._id,
        { token_verificacion: token_de_verificacion }
    )

    const enlace_de_verificacion = construirEnlaceDeVerificacion(token_de_verificacion)

    await mailerTransport.sendMail({
        to: usuario.email,
        from: ENVIRONMENT.GMAIL_USERNAME,
        subject: ASUNTO_EMAIL_VERIFICACION,
        html: plantillaEmailVerificacion({
            nombre: usuario.nombre,
            enlace: enlace_de_verificacion
        }),
        text: textoEmailVerificacion({
            nombre: usuario.nombre,
            enlace: enlace_de_verificacion
        }),
        // El logo se adjunta inline y el HTML lo referencia con cid
        attachments: [ADJUNTO_LOGO]
    })
}

/* --- Recuperacion de contraseña --- */

/* Token distinto del de verificacion: lleva el claim `tipo` para que
   uno no pueda usarse como el otro, y vive solo 30 minutos */
export function generarTokenDeRecuperacion(usuario) {
    return jwt.sign(
        {
            email: usuario.email,
            id: usuario._id,
            tipo: "recuperacion"
        },
        ENVIRONMENT.JWT_SECRET_KEY,
        { expiresIn: '30m' }
    )
}

/* El enlace del mail apunta al FRONTEND (/reset-password/:reset-token),
   pantalla con el formulario de la contraseña nueva */
export function construirEnlaceDeRecuperacion(token_de_recuperacion) {
    const url_frontend = ENVIRONMENT.URL_FRONTEND || ENVIRONMENT.URL_BACKEND
    return `${url_frontend}/reset-password/${token_de_recuperacion}`
}

/* Guarda el token en el usuario y envia el correo con el enlace
   para crear una contraseña nueva */
export async function enviarEmailDeRecuperacion(usuario) {
    const token_de_recuperacion = generarTokenDeRecuperacion(usuario)

    await actualizarUsuarioPorId(
        usuario._id,
        { token_recuperacion: token_de_recuperacion }
    )

    const enlace_de_recuperacion = construirEnlaceDeRecuperacion(token_de_recuperacion)

    await mailerTransport.sendMail({
        to: usuario.email,
        from: ENVIRONMENT.GMAIL_USERNAME,
        subject: ASUNTO_EMAIL_RECUPERACION,
        html: plantillaEmailRecuperacion({
            nombre: usuario.nombre,
            enlace: enlace_de_recuperacion
        }),
        text: textoEmailRecuperacion({
            nombre: usuario.nombre,
            enlace: enlace_de_recuperacion
        }),
        attachments: [ADJUNTO_LOGO]
    })
}
