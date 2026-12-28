const URL_BACKEND = 'http://localhost:8080'

/* Hace el fetch al backend y devuelve el JSON (mismo criterio que authService) */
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

/* GET /api/workspaces -> espacios de trabajo del usuario logueado
   con la cantidad de miembros de cada uno */
export async function obtenerMisEspacios (access_token) {
    return pedirJSON(
        '/api/workspaces',
        {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${access_token}`
            }
        }
    )
}

/* POST /api/workspaces -> crea un espacio de trabajo */
export async function crearEspacio (title, description, access_token) {
    return pedirJSON(
        '/api/workspaces',
        {
            method: 'POST',
            body: JSON.stringify({
                title: title,
                description: description
            }),
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${access_token}`
            }
        }
    )
}
