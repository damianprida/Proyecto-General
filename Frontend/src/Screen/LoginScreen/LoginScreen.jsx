import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router'
import { login } from '../../services/authService'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import useAuth from '../../hooks/useAuth'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './LoginScreen.css'

export default function LoginScreen() {
    const { formState, onChangeInput } = useForm({
        email: '',
        password: ''
    })

    const { loading, response, error, sendRequest } = useRequest()
    const { iniciarSesion } = useAuth()
    const navigate = useNavigate()

    function handleSubmit(event) {
        event.preventDefault()
        sendRequest(() => login(formState.email, formState.password))
    }

    // Cuando el backend responde con ok, guardamos el token y vamos al home
    useEffect(() => {
        if (!response || !response.ok) return

        iniciarSesion(response.data.access_token)
        navigate('/home', { replace: true })
    }, [response, iniciarSesion, navigate])

    return (
        <div className='auth-screen'>
            <header className='auth-brand'>
                <SlackLogo className='auth-logo' />
                <span className='auth-wordmark'>Slack</span>
            </header>

            <main className='auth-card'>
                <h1 className='auth-title'>Inicia sesión</h1>
                <p className='auth-subtitle'>
                    Ingresa tu correo electrónico y tu contraseña para continuar.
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
                    <div className='auth-field'>
                        <label className='auth-label' htmlFor="password">Contraseña</label>
                        <input
                            className='auth-input'
                            type="password"
                            id='password'
                            name='password'
                            placeholder='••••••••'
                            autoComplete='current-password'
                            required
                            value={formState.password}
                            onChange={onChangeInput}
                        />
                    </div>
                    {
                        response && !loading &&
                        <span className='auth-alert auth-alert--success'>
                            ¡Listo! Te llevamos a tu espacio de trabajo…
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
                            ? <button className='auth-button' disabled>Iniciando sesión…</button>
                            : <button className='auth-button' type='submit'>Iniciar sesión</button>
                    }
                </form>

                <p className='auth-footer'>
                    ¿Aún no tienes cuenta? <Link className='auth-link' to="/register">Regístrate</Link>
                </p>
            </main>
        </div>
    )
}
