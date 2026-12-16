
export function decodificarToken (access_token){
    try {
        const payload_base64 = access_token.split('.')[1]
        if(!payload_base64){
            return null
        }

        const payload_normal = payload_base64.replace(/-/g, '+').replace(/_/g, '/')

        const payload_utf8 = decodeURIComponent(
            atob(payload_normal)
                .split('')
                .map(caracter => '%' + ('00' + caracter.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        )

        const datos = JSON.parse(payload_utf8)

        if(datos.exp && datos.exp * 1000 < Date.now()){
            return null
        }

        return datos
    }
    catch {
        return null
    }
}