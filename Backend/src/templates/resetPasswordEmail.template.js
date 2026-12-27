import { CID_LOGO } from "./verificationEmail.template.js"

/* Template del mail de recuperacion de contraseña.
   Mismas decisiones de estilo que verificationEmail.template.js:
   misma paleta, misma tipografia y el logo viajando como adjunto
   inline (cid) porque los clientes de mail bloquean los data URI. */

export const ASUNTO_EMAIL_RECUPERACION = "Restablece tu contraseña de Slack"

function escaparHtml(texto) {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")
}

export function plantillaEmailRecuperacion({ nombre, enlace }) {
    const saludo = nombre ? `Hola ${escaparHtml(nombre)},` : "Hola,"

    return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="x-apple-disable-message-reformatting">
    <title>${ASUNTO_EMAIL_RECUPERACION}</title>
    <style>
        @media only screen and (max-width: 620px) {
            .email-container { width: 100% !important; }
            .email-padding { padding-left: 24px !important; padding-right: 24px !important; }
            .email-heading { font-size: 26px !important; }
        }
    </style>
</head>
<body style="margin:0;padding:0;background-color:#f8f8f8;font-family:'Noto Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">

    <!-- Texto preheader: es lo que se ve en la lista de correos -->
    <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:transparent;">
        Creá una contraseña nueva para tu cuenta en Slack.
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8f8f8;">
        <tr>
            <td align="center" style="padding:32px 12px;">

                <!-- Tarjeta -->
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #dddddd;border-radius:8px;">

                    <!-- Marca: logo + wordmark -->
                    <tr>
                        <td class="email-padding" style="padding:32px 40px 0;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td style="vertical-align:middle;">
                                        <img src="cid:${CID_LOGO}" width="40" height="40" alt="Slack" style="display:block;border:0;outline:none;text-decoration:none;">
                                    </td>
                                    <td style="vertical-align:middle;padding-left:10px;font-size:24px;font-weight:700;letter-spacing:-0.5px;line-height:40px;color:#4a154b;">
                                        Slack
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Titulo y saludo -->
                    <tr>
                        <td class="email-padding" style="padding:28px 40px 0;">
                            <h1 class="email-heading" style="margin:0;font-size:32px;line-height:1.2;font-weight:700;letter-spacing:-0.5px;color:#181818;">
                                Restablece tu contraseña
                            </h1>
                            <p style="margin:18px 0 0;font-size:16px;line-height:1.6;font-weight:700;color:#181818;">
                                ${saludo}
                            </p>
                            <p style="margin:10px 0 0;font-size:16px;line-height:1.6;color:#181818;">
                                Recibimos una solicitud para crear una contraseña nueva en tu cuenta.
                                Tocá el botón de abajo para elegirla.
                            </p>
                        </td>
                    </tr>

                    <!-- Boton principal -->
                    <tr>
                        <td class="email-padding" style="padding:28px 40px 0;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0;">
                                <tr>
                                    <td style="background-color:#611f69;border-radius:4px;">
                                        <a href="${enlace}" style="display:inline-block;padding:0 28px;height:48px;line-height:48px;font-size:17px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:4px;">
                                            Restablecer contraseña
                                        </a>
                                    </td>
                                </tr>
                            </table>
                            <p style="margin:20px 0 0;font-size:14px;line-height:1.6;color:#616061;">
                                Este enlace vence en 30 minutos y solo puede usarse una vez.
                                Si no pediste este cambio, ignora este mensaje: tu contraseña queda intacta.
                            </p>
                        </td>
                    </tr>

                    <!-- Enlace alternativo -->
                    <tr>
                        <td class="email-padding" style="padding:24px 40px 0;">
                            <p style="margin:0;font-size:14px;line-height:1.6;color:#616061;">
                                ¿No te funciona el botón? Copia y pega este enlace en tu navegador:
                            </p>
                            <p style="margin:8px 0 0;font-size:14px;line-height:1.6;word-break:break-all;">
                                <a href="${enlace}" style="color:#611f69;font-weight:600;text-decoration:underline;">${enlace}</a>
                            </p>
                        </td>
                    </tr>

                    <!-- Pie -->
                    <tr>
                        <td class="email-padding" style="padding:32px 40px 32px;">
                            <p style="margin:0;padding-top:24px;border-top:1px solid #dddddd;font-size:13px;line-height:1.6;color:#616061;">
                                Si no fuiste vos, no hace nada y seguís con tu contraseña actual.
                                Por seguridad nunca te vamos a pedir tu contraseña por correo.
                            </p>
                            <p style="margin:12px 0 0;font-size:13px;line-height:1.6;color:#9e9e9e;">
                                © 2026 Slack · Este es un correo automático, por favor no respondas a este mensaje.
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>`
}

/* Version en texto plano, por si el cliente no muestra el HTML */
export function textoEmailRecuperacion({ nombre, enlace }) {
    const saludo = nombre ? `Hola ${nombre},` : "Hola,"

    return [
        saludo,
        "",
        "Recibimos una solicitud para crear una contraseña nueva en tu cuenta.",
        "",
        `Restablecer contraseña: ${enlace}`,
        "",
        "Este enlace vence en 30 minutos y solo puede usarse una vez.",
        "Si no pediste este cambio, ignora este mensaje: tu contraseña queda intacta.",
        "",
        "© 2026 Slack"
    ].join("\n")
}
