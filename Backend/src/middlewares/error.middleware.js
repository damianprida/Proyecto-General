
function errorMiddleware(error, request, response, next) {
    console.log("ERROR NO MANEJADO:", error)

    const status = error.status || 500
    const message = status >= 500 ? "Error interno del servidor" : error.message

    return response.status(status).json({
        ok: false,
        message,
        error: error.message
    })
}

export default errorMiddleware
