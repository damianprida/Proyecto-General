import { Link } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { forgotPassword } from '../../services/authService'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './ForgotPasswordScreen.css'

/* Pantalla de inicio del recupero de contraseña (/forgot-password):
   pide el mail del usuario y le dispara al backend el envio del
   correo con el enlace para crear una contraseña nueva */
export default function ForgotPasswordScreen() {
    const { formState, onChangeInput } = useForm({
        email: ''
    })

    const { loading, response, error, sendRequest } = useRequest()

    function handleSubmit(event) {
        event.preventDefault()
        sendRequest(() => forgotPassword(formState.email))
    }

    return (
        <div className='auth-screen'>
            <header className='auth-brand'>
                <SlackLogo className='auth-logo' />
                <span className='auth-wordmark'>Slack</span>
            </header>

            <main className='auth-card'>
                <h1 className='auth-title'>¿Has olvidado tu contraseña?</h1>
                <p className='auth-subtitle'>
                    Ingresa tu correo electrónico y te enviaremos las instrucciones
                    para crear una contraseña nueva.
                </p>

                <form className='auth-form' onSubmit={handleSubmit}>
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
                        <span className='auth-hint'>
                            Usa el correo con el que te registraste.
                        </span>
                    </div>

                    {
                        response && !loading &&
                        <span className='auth-alert auth-alert--success'>
                            {response.message || 'Si ese correo está registrado, te enviaremos un enlace para restablecer tu contraseña'}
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
                            ? <button className='auth-button' disabled>Enviando instrucciones…</button>
                            : <button className='auth-button' type='submit'>Restablecer contraseña</button>
                    }
                </form>

                <p className='auth-footer'>
                    ¿Ya la recordaste? <Link className='auth-link' to="/login">Inicia sesión</Link>
                </p>

                <p className='auth-footer'>
                    ¿Aún no tienes cuenta? <Link className='auth-link' to="/register">Regístrate</Link>
                </p>
            </main>
        </div>
    )
}
