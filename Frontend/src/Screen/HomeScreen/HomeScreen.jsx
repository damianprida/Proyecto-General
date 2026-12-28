import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import useAuth from '../../hooks/useAuth'
import { obtenerMisEspacios } from '../../services/workspaceService'
import SlackLogo from '../../Components/SlackLogo.jsx'
import './HomeScreen.css'

/* Colores de los iconos, rotando como hace Slack */
const COLORES_ICONO = ['#e01e5a', '#36c5f0', '#2eb67d', '#ecb22e', '#611f69']

function inicialesDe (nombre) {
    return (nombre || '?').trim().charAt(0).toUpperCase()
}

function colorDe (id) {
    const texto = String(id || '')
    let acumulado = 0

    for (const letra of texto) {
        acumulado += letra.charCodeAt(0)
    }

    return COLORES_ICONO[acumulado % COLORES_ICONO.length]
}

export default function HomeScreen() {
    const navigate = useNavigate()
    const { access_token, user, cerrarSesion } = useAuth()
    const correoSinVerificar = user?.email_verificado === false

    const [espacios, setEspacios] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    function handleCerrarSesion() {
        cerrarSesion()
        navigate('/login')
    }

    useEffect(() => {
        let vigente = true

        async function cargarEspacios() {
            setLoading(true)
            setError(null)

            try {
                const data = await obtenerMisEspacios(access_token)

                if (!data.ok) {
                    throw new Error(data.message)
                }

                if (vigente) {
                    setEspacios(data.data?.espacios ?? [])
                }
            }
            catch (error) {
                if (vigente) {
                    setError(error.message)
                    setEspacios([])
                }
            }
            finally {
                if (vigente) {
                    setLoading(false)
                }
            }
        }

        cargarEspacios()

        return () => {
            vigente = false
        }
    }, [access_token])

    return (
        <div className='home-screen'>
            <header className='home-header'>
                <span className='home-brand'>
                    <SlackLogo className='home-logo' />
                    <span className='home-wordmark'>Slack</span>
                </span>
                <div className='home-header-actions'>
                    {user?.nombre && (
                        <span className='home-user-name'>{user.nombre}</span>
                    )}
                    <button className='home-logout' onClick={handleCerrarSesion}>
                        Cerrar sesión
                    </button>
                </div>
            </header>

            <section className='home-hero'>
                <h1 className='home-hero-title'>¡Hola de nuevo! 👋</h1>
                <p className='home-hero-subtitle'>Elige un espacio de trabajo para comenzar.</p>
            </section>

            <main className='home-main'>
                <section className='home-workspaces'>
                    <h2 className='home-section-title'>
                        <span className='home-section-icon' aria-hidden='true'>
                            <svg viewBox='0 0 16 16' width='16' height='16' fill='none' stroke='currentColor' strokeWidth='1.5'>
                                <rect x='1' y='1' width='5.5' height='5.5' rx='1' />
                                <rect x='9.5' y='1' width='5.5' height='5.5' rx='1' />
                                <rect x='1' y='9.5' width='5.5' height='5.5' rx='1' />
                                <rect x='9.5' y='9.5' width='5.5' height='5.5' rx='1' />
                            </svg>
                        </span>
                        Mis espacios de trabajo
                    </h2>

                    {correoSinVerificar && (
                        <div className='home-verify-notice' role='status'>
                            <p className='home-verify-text'>
                                Tu correo electrónico aún no está verificado. Verifícalo con el enlace que te enviamos para poder crear espacios de trabajo.
                            </p>
                            <Link className='home-verify-link' to='/resend-verification-email'>
                                Reenviar correo de verificación
                            </Link>
                        </div>
                    )}

                    <div className='home-card'>
                        <div className='home-card-tabbar'>
                            <div className='home-card-tab'>Espacios de trabajo</div>
                        </div>

                        <div className='home-card-body'>
                            {loading && (
                                <p className='home-empty'>Cargando tus espacios de trabajo…</p>
                            )}

                            {!loading && error && (
                                <p className='home-error'>Error: {error}</p>
                            )}

                            {!loading && !error && espacios.length === 0 && (
                                <p className='home-empty'>Aun no tienes espacios de trabajo</p>
                            )}

                            {!loading && !error && espacios.length > 0 && (
                                <p className='home-ready'>Listo para iniciar</p>
                            )}

                            {!loading && !error && espacios.length > 0 && (
                                <ul className='home-list'>
                                    {espacios.map(espacio => (
                                        <li key={espacio.id}>
                                            <button
                                                className='home-workspace'
                                                onClick={() => navigate(`/workspace/${espacio.id}`)}
                                            >
                                                <span
                                                    className='home-workspace-icon'
                                                    style={{ backgroundColor: colorDe(espacio.id) }}
                                                    aria-hidden='true'
                                                >
                                                    {inicialesDe(espacio.nombre)}
                                                </span>

                                                <span className='home-workspace-info'>
                                                    <span className='home-workspace-name'>
                                                        {espacio.nombre}
                                                    </span>
                                                    <span className='home-workspace-members'>
                                                        {espacio.cantidad_miembros} {espacio.cantidad_miembros === 1 ? 'miembro' : 'miembros'}
                                                        {espacio.rol && (
                                                            <>
                                                                {' · '}
                                                                <span className='home-workspace-role'>{espacio.rol}</span>
                                                            </>
                                                        )}
                                                    </span>
                                                </span>

                                                <span className='home-workspace-action'>
                                                    <span className='home-workspace-start'>Iniciar</span>
                                                    <span className='home-workspace-arrow' aria-hidden='true'>→</span>
                                                </span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <footer className='home-card-footer'>
                            <button
                                className='home-create'
                                onClick={() => navigate('/create-workspace')}
                                disabled={correoSinVerificar}
                                title={correoSinVerificar ? 'Verifica tu correo electrónico para crear espacios de trabajo' : undefined}
                            >
                                Crear nuevos espacios
                            </button>
                        </footer>
                    </div>
                </section>
            </main>
        </div>
    )
}
