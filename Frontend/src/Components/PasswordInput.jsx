import { useState } from 'react'
import './PasswordInput.css'

/* Input de contraseña con el "ojito" tipico para mostrar/ocultar el valor.
   Se usa en LoginScreen, RegisterScreen y ResetPasswordScreen para no
   duplicar el estado de visibilidad en cada pantalla.
   El boton es type="button" para que no dispare el submit del formulario. */

const ICON_OJO_ABIERTO = (
    <svg viewBox="0 0 24 24" width='20' height='20' aria-hidden='true' focusable='false'>
        <path
            d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12Z"
            fill='none'
            stroke='currentColor'
            strokeWidth='1.7'
            strokeLinecap='round'
            strokeLinejoin='round'
        />
        <circle cx='12' cy='12' r='3' fill='none' stroke='currentColor' strokeWidth='1.7' />
    </svg>
)

const ICON_OJO_TACHADO = (
    <svg viewBox='0 0 24 24' width='20' height='20' aria-hidden='true' focusable='false'>
        <path
            d="M3 3l18 18M10.6 10.7a3 3 0 0 0 4.2 4.2M9.9 5.2A9.7 9.7 0 0 1 12 5c6.5 0 10.5 7 10.5 7a18.4 18.4 0 0 1-3.6 4.6M6.3 6.4A18.5 18.5 0 0 0 1.5 12S5.5 19 12 19a9.6 9.6 0 0 0 3.6-.7"
            fill='none'
            stroke='currentColor'
            strokeWidth='1.7'
            strokeLinecap='round'
            strokeLinejoin='round'
        />
    </svg>
)

export default function PasswordInput({
    id,
    name,
    value,
    onChange,
    placeholder = '••••••••',
    autoComplete = 'current-password',
    required = false,
    minLength
}) {
    const [visible, setVisible] = useState(false)

    return (
        <div className='auth-input-wrap'>
            <input
                className='auth-input auth-input--with-toggle'
                type={visible ? 'text' : 'password'}
                id={id}
                name={name}
                placeholder={placeholder}
                autoComplete={autoComplete}
                required={required}
                minLength={minLength}
                value={value}
                onChange={onChange}
            />
            <button
                type='button'
                className='auth-input-toggle'
                onClick={() => setVisible(esta_visible => !esta_visible)}
                aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                aria-pressed={visible}
                title={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                tabIndex={0}
            >
                {visible ? ICON_OJO_TACHADO : ICON_OJO_ABIERTO}
            </button>
        </div>
    )
}
