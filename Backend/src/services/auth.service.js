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

export function construirEnlaceDeVerificacion(token_de_verificacion) {
    const url_frontend = ENVIRONMENT.URL_FRONTEND || ENVIRONMENT.URL_BACKEND
    return `${url_frontend}/email-verified/${token_de_verificacion}`
}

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
        attachments: [ADJUNTO_LOGO]
    })
}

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

export function construirEnlaceDeRecuperacion(token_de_recuperacion) {
    const url_frontend = ENVIRONMENT.URL_FRONTEND || ENVIRONMENT.URL_BACKEND
    return `${url_frontend}/reset-password/${token_de_recuperacion}`
}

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
