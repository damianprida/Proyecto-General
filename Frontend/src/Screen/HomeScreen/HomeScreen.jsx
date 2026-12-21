import { useNavigate } from 'react-router'
import useAuth from '../../hooks/useAuth'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './HomeScreen.css'

export default function HomeScreen() {
    const navigate = useNavigate()
    const { user, cerrarSesion } = useAuth()

    function handleCerrarSesion (){
        cerrarSesion()
        navigate('/login')
    }

    return (
        <div className='home-screen'>
            <header className='home-header'>
                <span className='home-brand'>
                    <SlackLogo className='home-logo' />
                    <span className='home-wordmark'>Slack</span>
                </span>
                <button className='home-logout' onClick={handleCerrarSesion}>
                    Cerrar sesión
                </button>
            </header>

            <main className='home-main'>
                <section className='home-card'>
                    <h1 className='home-title'>Bienvenido a Slack, {user?.nombre}!</h1>
                    <p className='home-subtitle'>Este es tu espacio de trabajo.</p>

                    <dl className='home-info'>
                        <div className='home-info-row'>
                            <dt className='home-info-label'>Nombre</dt>
                            <dd className='home-info-value'>{user?.nombre}</dd>
                        </div>
                        <div className='home-info-row'>
                            <dt className='home-info-label'>Email</dt>
                            <dd className='home-info-value'>{user?.email}</dd>
                        </div>
                        <div className='home-info-row'>
                            <dt className='home-info-label'>Id de usuario</dt>
                            <dd className='home-info-value'>{user?.id}</dd>
                        </div>
                    </dl>
                </section>
            </main>
        </div>
    )
}
