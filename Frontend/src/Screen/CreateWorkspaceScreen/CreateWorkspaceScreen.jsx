import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router'
import useAuth from '../../hooks/useAuth'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { crearEspacio } from '../../services/workspaceService'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './CreateWorkspaceScreen.css'

export default function CreateWorkspaceScreen() {
    const navigate = useNavigate()
    const { access_token, user, cerrarSesion } = useAuth()
    const { formState, onChangeInput } = useForm({
        title: '',
        description: ''
    })
    const { loading, response, error, sendRequest } = useRequest()

    function handleCerrarSesion() {
        cerrarSesion()
        navigate('/login')
    }

    function handleSubmit(event) {
        event.preventDefault()
        sendRequest(() => crearEspacio(
            formState.title,
            formState.description,
            access_token
        ))
    }

    // Cuando el backend responde con ok, volvemos a la lista de espacios
    useEffect(() => {
        if (!response || !response.ok) return

        navigate('/home', { replace: true })
    }, [response, navigate])

    return (
        <div className='create-screen'>
            <header className='create-header'>
                <span className='create-brand'>
                    <SlackLogo className='create-logo' />
                    <span className='create-wordmark'>Slack</span>
                </span>
                <div className='create-header-actions'>
                    {user?.nombre && (
                        <span className='create-user-name'>{user.nombre}</span>
                    )}
                    <button className='create-logout' onClick={handleCerrarSesion}>
                        Cerrar sesión
                    </button>
                </div>
            </header>

            <main className='create-main'>
                <section className='create-card'>
                    <h1 className='create-title'>Crear nuevos espacios</h1>
                    <p className='create-subtitle'>
                        Dale un nombre a tu nuevo espacio de trabajo.
                    </p>

                    <form className='create-form' onSubmit={handleSubmit}>
                        <div className='create-field'>
                            <label className='create-label' htmlFor='title'>Nombre del espacio</label>
                            <input
                                className='create-input'
                                type='text'
                                id='title'
                                name='title'
                                placeholder='Mi equipo'
                                required
                                value={formState.title}
                                onChange={onChangeInput}
                            />
                        </div>

                        <div className='create-field'>
                            <label className='create-label' htmlFor='description'>Descripción (opcional)</label>
                            <textarea
                                className='create-input create-textarea'
                                id='description'
                                name='description'
                                placeholder='¿De qué se trata este espacio?'
                                rows={3}
                                value={formState.description}
                                onChange={onChangeInput}
                            />
                        </div>

                        {
                            error && !loading &&
                            <span className='create-alert create-alert--error'>
                                Error: {error}
                            </span>
                        }

                        {
                            loading
                                ? <button className='create-button' disabled>Creando…</button>
                                : <button className='create-button' type='submit'>Crear espacio</button>
                        }
                    </form>

                    <p className='create-footer'>
                        <Link className='create-link' to='/home'>Cancelar</Link>
                    </p>
                </section>
            </main>
        </div>
    )
}
