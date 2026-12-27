import { Link } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { resendVerificationEmail } from '../../services/authService'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './ResendVerificationEmailScreen.css'

export default function ResendVerificationEmailScreen() {
    const { formState, onChangeInput } = useForm({
        email: ''
    })

    const { loading, response, error, sendRequest } = useRequest()

    function handleSubmitResend(event) {
        event.preventDefault()
        sendRequest(() => resendVerificationEmail(formState.email))
    }

    return (
        <div className='auth-screen'>
            <header className='auth-brand'>
                <SlackLogo className='auth-logo' />
                <span className='auth-wordmark'>Slack</span>
            </header>

            <main className='auth-card'>
                <h1 className='auth-title'>Reenviar correo de verificación</h1>
                <p className='auth-subtitle'>
                    Ingresá el correo con el que te registraste y te enviamos
                    las instrucciones para la verificación.
                </p>

                <form className='auth-form' onSubmit={handleSubmitResend}>
                    <div className='auth-field'>
                        <label className='auth-label' htmlFor="email">Correo electrónico</label>
                        <input
                            className='auth-input'
                            type="email"
                            id='email'
                            name='email'
                            placeholder='ana@empresa.com'
                            autoComplete='email'
                            required
                            value={formState.email}
                            onChange={onChangeInput}
                        />
                    </div>
                    {
                        response && !loading &&
                        <span className='auth-alert auth-alert--success'>
                            {response.message || 'Te enviaremos un correo electronico con los pasos para verificar tu cuenta'}
                        </span>
                    }
                    {
                        error && !loading &&
                        <span className='auth-alert auth-alert--error'>
                            Error: {error}
                        </span>
                    }
                    {
                        loading
                            ? <button className='auth-button' disabled>Enviando…</button>
                            : <button className='auth-button' type='submit'>Reenviar correo</button>
                    }
                </form>

                <p className='auth-footer'>
                    ¿Aún no tienes cuenta? <Link className='auth-link' to="/register">Regístrate</Link>
                </p>

                <p className='auth-footer'>
                    ¿Ya validaste tu correo? <Link className='auth-link' to="/login">Inicia sesión</Link>
                </p>
            </main>
        </div>
    )
}
