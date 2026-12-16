import { useContext } from "react"
import { AuthContext } from "../Context/AuthContext"

export default function useAuth (){
    const contexto = useContext(AuthContext)

    if(!contexto){
        throw new Error('useAuth debe usarse dentro de <AuthContextProvider>')
    }

    return contexto
}