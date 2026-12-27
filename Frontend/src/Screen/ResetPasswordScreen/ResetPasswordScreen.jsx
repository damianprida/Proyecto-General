import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { resetPassword } from '../../services/authService'
import SlackLogo from '../../Components/SlackLogo.jsx'
import PasswordInput from '../../Components/PasswordInput.jsx'
import './ResetPasswordScreen.css'

/* Pantalla a la que lleva el boton del correo de recuperacion
   (el backend arma el enlace /reset-password/:reset-token).
   Tiene el formulario de la contraseña nueva y, cuando el backend
   responde ok, espera 3 segundos y manda al login. */
export default function ResetPasswordScreen() {
    const { resetToken } = useParams()

    const { formState, onChangeInput } = useForm({
        password: '',
        password_confirm: ''
    })

    const { loading, response, error, sendRequest } = useRequest()
    const navigate = useNavigate()

    const [segundos, setSegundos] = useState(3)

    function handleSubmit(event) {
        event.preventDefault()

        if (formState.password !== formState.password_confirm) {
            return window.alert('Las contraseñas no coinciden')
        }

        sendRequest(() => resetPassword(resetToken, formState.password))
    }

    // Cuenta regresiva de 3 segundos hasta volver a la pantalla de login
    useEffect(() => {
        if (!response) return

        if (segundos <= 0) {
            navigate('/login', { replace: true })
            return
        }

        const timer = setTimeout(() => setSegundos(segundo => segundo - 1), 1000)
        return () => clearTimeout(timer)
    }, [response, segundos]) // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className='auth-screen'>
            <header className='auth-brand'>
                <SlackLogo className='auth-logo' />
                <span className='auth-wordmark'>Slack</span>
            </header>

            <main className='auth-card'>
                <h1 className='auth-title'>Crear nueva contraseña</h1>
                <p className='auth-subtitle'>
                    Ingresá tu nueva contraseña. Este enlace solo puede
                    usarse una vez.
                </p>

                <form className='auth-form' onSubmit={handleSubmit}>
                    <div className='auth-field'>
                        <label className='auth-label' htmlFor="password">Nueva contraseña</label>
                        <PasswordInput
                            id='password'
                            name='password'
                            autoComplete='new-password'
                            minLength={8}
                            required
                            value={formState.password}
                            onChange={onChangeInput}
                        />
                        <span className='auth-hint'>
                            Mínimo 8 caracteres.
                        </span>
                    </div>

                    <div className='auth-field'>
                        <label className='auth-label' htmlFor="password_confirm">Repetir contraseña</label>
                        <PasswordInput
                            id='password_confirm'
                            name='password_confirm'
                            autoComplete='new-password'
                            minLength={8}
                            required
                            value={formState.password_confirm}
                            onChange={onChangeInput}
                        />
                    </div>

                    {
                        response && !loading &&
                        <span className='auth-alert auth-alert--success'>
                            {response.message || 'Contraseña actualizada correctamente'} Te llevamos al inicio de sesión en {segundos}…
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
                            ? <button className='auth-button' disabled>Guardando…</button>
                            : <button className='auth-button' type='submit'>Guardar contraseña</button>
                    }
                </form>

                <p className='auth-footer'>
                    <Link className='auth-link' to="/login">Volver a iniciar sesión</Link>
                </p>
            </main>
        </div>
    )
}
