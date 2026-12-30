import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { verifyEmail } from '../../services/authService'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './EmailVerifiedScreen.css'

export default function EmailVerifiedScreen() {
    const { verificationToken } = useParams()
    const { loading, response, error, sendRequest } = useRequest()

    const yaPidio = useRef(false)

    useEffect(() => {
        if (yaPidio.current) return
        yaPidio.current = true
        sendRequest(() => verifyEmail(verificationToken))
    }, [verificationToken])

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
