import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { login } from '../../services/authService'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import useAuth from '../../hooks/useAuth'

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
        <div>
            <h1>Iniciar Sesión</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Ingrese su email: </label>
                    <input
                        type="email"
                        id='email'
                        name='email'
                        value={formState.email}
                        onChange={onChangeInput}
                    />
                </div>
                <div>
                    <label htmlFor="password">Ingrese su contraseña: </label>
                    <input
                        type="password"
                        id='password'
                        name='password'
                        value={formState.password}
                        onChange={onChangeInput}
                    />
                </div>
                {
                    response && !loading && <span>Inicio de sesion exitoso</span>
                }
                {
                    error && !loading && <span>Error: {error}</span>
                }
                {
                    loading
                        ? <button disabled>Cargando</button>
                        : <button type='submit'>Iniciar Sesión</button>
                }
            </form>
        </div>
    )
}
