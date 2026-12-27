const URL_BACKEND = 'http://localhost:8080'

/* Hace el fetch y devuelve el JSON del backend.
   Si no hay conexion o el servidor responde algo que no es JSON,
   lanzamos un Error con un mensaje claro (useRequest lo captura). */
async function pedirJSON (path, opciones) {
    let response

    try {
        response = await fetch(URL_BACKEND + path, opciones)
    }
    catch (error) {
        throw new Error("No se pudo conectar con el servidor. ¿Esta encendido el backend?", { cause: error })
    }

    try {
        return await response.json()
    }
    catch (error) {
        throw new Error(`El servidor respondio algo invalido (status ${response.status})`, { cause: error })
    }
}

export async function register (name, email, password){
    return pedirJSON(
        '/api/auth/register',
        {
            method: 'POST',
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}

export async function login (email, password){
    return pedirJSON(
        '/api/auth/login',
        {
            method: 'POST',
            body: JSON.stringify({
                email: email,
                password: password
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}

export async function resendVerificationEmail (email){
    return pedirJSON(
        '/api/auth/resend-verification-email',
        {
            method: 'POST',
            body: JSON.stringify({
                email: email
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}

export async function verifyEmail (verificationToken){
    return pedirJSON(
        `/api/auth/verify-email/${encodeURIComponent(verificationToken)}`
    )
}

export async function forgotPassword (email){
    return pedirJSON(
        '/api/auth/forgot-password',
        {
            method: 'POST',
            body: JSON.stringify({
                email: email
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}

export async function resetPassword (resetToken, password){
    return pedirJSON(
        `/api/auth/reset-password/${encodeURIComponent(resetToken)}`,
        {
            method: 'POST',
            body: JSON.stringify({
                password: password
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}
