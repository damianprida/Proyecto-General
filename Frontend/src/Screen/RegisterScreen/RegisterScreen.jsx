import { useEffect } from 'react'
import useForm from '../../hooks/useForm.jsx'
import { register } from '../../services/authService.js'
import useRequest from '../../hooks/useRequest.jsx'
import { useNavigate, Link } from 'react-router'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './RegisterScreen.css'

export default function RegisterScreen() {
    const navigate = useNavigate()
    const {formState, onChangeInput} = useForm({
        name: '',
        email: '',
        password: ''
    })

    const {loading, response, error, sendRequest} = useRequest()

    function handleSubmitRegister (event){
        event.preventDefault()

        sendRequest(
            () => {
                return register(formState.name, formState.email, formState.password)
            }
        )
    }
    // El timer vive en un useEffect: se crea una sola vez por respuesta
    // y se limpia si el componente se desmonta antes de tiempo
    useEffect(() => {
        if (!response || !response.ok) return

        const timer = setTimeout(() => {
            navigate('/login')
        }, 2000)

        return () => clearTimeout(timer)
    }, [response, navigate])

    return (
        <div className='auth-screen'>
            <header className='auth-brand'>
                <SlackLogo className='auth-logo' />
                <span className='auth-wordmark'>Slack</span>
            </header>

            <main className='auth-card'>
                <h1 className='auth-title'>Regístrate gratis</h1>
                <p className='auth-subtitle'>
                    Usa tu nombre, tu email y tu contraseña para crear tu cuenta.
                </p>

                <form className='auth-form' onSubmit={handleSubmitRegister}>
                    <div className='auth-field'>
                        <label className='auth-label' htmlFor="name">Nombre completo</label>
                        <input
                            className='auth-input'
                            type="text"
                            id='name'
                            name='name'
                            placeholder='ej. Ana Pérez'
                            autoComplete='name'
                            required
                            value={formState.name}
                            onChange={onChangeInput}
                        />
                    </div>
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
                            Usaremos este correo para que inicies sesión.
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
                            autoComplete='new-password'
                            required
                            value={formState.password}
                            onChange={onChangeInput}
                        />
                    </div>
                    {
                        response && !loading &&
                        <span className='auth-alert auth-alert--success'>
                            ¡Registro exitoso! Te redirigimos al inicio de sesión…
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
                        ? <button className='auth-button' disabled>Creando cuenta…</button>
                        : <button className='auth-button' type='submit'>Crear cuenta</button>
                    }
                </form>

                <p className='auth-footer'>
                    ¿Ya estás registrado? <Link className='auth-link' to="/login">Inicia sesión</Link>
                </p>
            </main>
        </div>
    )
}
