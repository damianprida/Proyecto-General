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
