import ENVIRONMENT from "../config/environment.config.js";
import mailerTransport from "../config/mailer.config.js";
import { actualizarUsuarioPorId } from "../repository/user.repository.js";
import jwt from 'jsonwebtoken'

/* Servicio de autenticacion: concentra la logica de generar y enviar
   el mail de verificacion, para re-utilizarla desde register y desde
   el reenvio de la verificacion (POST /api/auth/resend-verification-email) */

export function generarTokenDeVerificacion(usuario) {
    return jwt.sign(
        {
            email: usuario.email,
            id: usuario._id
        },
        ENVIRONMENT.JWT_SECRET_KEY,
        { expiresIn: '24h' }
    )
}

export function construirEnlaceDeVerificacion(token_de_verificacion) {
    return `${ENVIRONMENT.URL_BACKEND}/api/auth/verify-email/${token_de_verificacion}`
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
        subject: 'Verifica tu correo electronico',
        html: `
            <h1>Verifica tu correo electronico</h1>
            <a href='${enlace_de_verificacion}'>Click aqui</a>
        `
    })
}
