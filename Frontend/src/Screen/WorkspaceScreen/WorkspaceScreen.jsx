import { useParams, useNavigate, Link } from 'react-router'
import useAuth from '../../hooks/useAuth'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './WorkspaceScreen.css'

export default function WorkspaceScreen() {
    const { workspace_id } = useParams()
    const navigate = useNavigate()
    const { user, cerrarSesion } = useAuth()

    function handleCerrarSesion() {
        cerrarSesion()
        navigate('/login')
    }

    return (
        <div className='workspace-screen'>
            <header className='workspace-header'>
                <span className='workspace-brand'>
                    <SlackLogo className='workspace-logo' />
                    <span className='workspace-wordmark'>Slack</span>
                </span>
                <div className='workspace-header-actions'>
                    {user?.nombre && (
                        <span className='workspace-user-name'>{user.nombre}</span>
                    )}
                    <button className='workspace-logout' onClick={handleCerrarSesion}>
                        Cerrar sesión
                    </button>
                </div>
            </header>

            <main className='workspace-main'>
                <section className='workspace-card'>
                    <h1 className='workspace-title'>Espacio de trabajo</h1>
                    <p className='workspace-subtitle'>
                        Estas dentro del espacio de trabajo con el id:
                    </p>
                    <p className='workspace-id'>{workspace_id}</p>
                    <p className='workspace-hint'>
                        Esta pantalla todavia esta en construccion.
                    </p>
                    <Link className='workspace-back' to='/home'>
                        Volver a Mis espacios de trabajo
                    </Link>
                </section>
            </main>
        </div>
    )
}
