import jwt from 'jsonwebtoken'
import ENVIRONMENT from '../config/environment.config.js'

function authMiddleware (request, response, next){
    try{
        /* 
        los tokens de acceso se suelen mandar por header de authorizacion
        */
        const authorization_header = request.headers.authorization
    
        if(!authorization_header){
            return response.status(401).json({
                ok:false,
                message: "No hay credencial de acceso"
            })
        }
    
        const access_token = authorization_header.split(' ')[1]
    
        if(!access_token){
            return response.status(401).json({
                ok:false,
                message: "No hay credencial de acceso"
            })
        }
    
    
        const datos_sesion = jwt.verify(access_token, ENVIRONMENT.JWT_SECRET_KEY)
        
        request.user = datos_sesion
        next()
    }
    catch(error){
        if(
            error instanceof jwt.JsonWebTokenError  
            || 
            error instanceof jwt.TokenExpiredError 
            || 
            error instanceof jwt.NotBeforeError 
        ){
            return response.status(401).json({
                ok: false,
                message: 'Token invalido'
            })
        }
        else{
            return response.status(500).json({
                ok: false,
                message: 'Error interno del servidor'
            })
        }
    }
}

export default authMiddleware