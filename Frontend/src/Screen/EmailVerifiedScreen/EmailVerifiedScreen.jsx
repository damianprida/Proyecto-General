import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { verifyEmail } from '../../services/authService'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './EmailVerifiedScreen.css'

/* Pantalla a la que lleva el boton del correo de verificacion
   (el backend arma el enlace /email-verified/:verification-token).
   Al montarse, valida el token contra el backend y muestra la respuesta. */
export default function EmailVerifiedScreen() {
    const { verificationToken } = useParams()
    const { loading, response, error, sendRequest } = useRequest()

    // Evita doble fetch en StrictMode (la verificacion es idempotente,
    // pero asi solo disparamos una request)
    const yaPidio = useRef(false)

    useEffect(() => {
        if (yaPidio.current) return
        yaPidio.current = true
        sendRequest(() => verifyEmail(verificationToken))
    }, [verificationToken]) // eslint-disable-line react-hooks/exhaustive-deps

    // loading arranca en false, asi que hasta que no haya respuesta ni error
    // seguimos en "verificando" (evita un flash de tarjeta vacia al montar)
    const verificando = loading || (!response && !error)

    return (
        <div className='auth-screen'>
            <header className='auth-brand'>
                <SlackLogo className='auth-logo' />
                <span className='auth-wordmark'>Slack</span>
            </header>

            <main className='auth-card'>
                <h1 className='auth-title'>Verificación de correo</h1>

                {
                    verificando &&
                    <p className='auth-subtitle email-verified__loading'>
                        Estamos validando tu cuenta, aguarda unos instantes…
                    </p>
                }

                {
                    !verificando && response &&
                    <span className='auth-alert auth-alert--success'>
                        {response.message || 'Email verificado correctamente'}
                    </span>
                }

                {
                    !verificando && error &&
                    <span className='auth-alert auth-alert--error'>
                        Error: {error}
                    </span>
                }

                <p className='auth-footer'>
                    {!verificando && response
                        ? <>Ya puedes iniciar sesión con tu cuenta <Link className='auth-link' to="/login">Inicia sesión</Link></>
                        : <>¿Necesitas ayuda? <Link className='auth-link' to="/login">Inicia sesión</Link></>
                    }
                </p>
            </main>
        </div>
    )
}
