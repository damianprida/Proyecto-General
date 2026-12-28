// El contexto y el provider viven en el mismo archivo a proposito:
// useAuth importa el contexto desde aqui
/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useCallback, useMemo } from "react"
import { decodificarToken } from "../Utils/tokenUtils"

export const AuthContext = createContext()

const ACCESS_TOKEN_NOMBRE = 'access_token'

function leerSesionGuardada (){
    const access_token = localStorage.getItem(ACCESS_TOKEN_NOMBRE)

    if(!access_token){
        return { access_token: null, user: null }
    }

    const datos = decodificarToken(access_token)

    if(!datos){
        localStorage.removeItem(ACCESS_TOKEN_NOMBRE)
        return { access_token: null, user: null }
    }

    return {
        access_token,
        user: {
            id: datos.id,
            nombre: datos.nombre,
            email: datos.email,
            email_verificado: datos.email_verificado
        }
    }
}

export function AuthContextProvider ({children}){
    const [sesion, setSesion] = useState(leerSesionGuardada)

    /* useCallback: si estas funciones se recrearan en cada render, cualquier
       useEffect que dependa de ellas se dispararia en bucle infinito
       (React: "Maximum update depth exceeded") */
    const iniciarSesion = useCallback((access_token) => {
        localStorage.setItem(ACCESS_TOKEN_NOMBRE, access_token)

        const datos = decodificarToken(access_token)

        setSesion({
            access_token,
            user: datos
                ? {
                    id: datos.id,
                    nombre: datos.nombre,
                    email: datos.email,
                    email_verificado: datos.email_verificado
                }
                : null
        })
    }, [])

    const cerrarSesion = useCallback(() => {
        localStorage.removeItem(ACCESS_TOKEN_NOMBRE)
        setSesion({ access_token: null, user: null })
    }, [])

    const value = useMemo(() => ({
        access_token: sesion.access_token,
        user: sesion.user,
        isAuthenticated: Boolean(sesion.access_token),
        iniciarSesion,
        cerrarSesion
    }), [sesion, iniciarSesion, cerrarSesion])

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider