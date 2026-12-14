import React, { useState } from 'react'
import useForm from '../../hooks/useForm.jsx'

export default function LoginScreen() {
    const {formState, onChangeInput} = useForm({
        email: '',
        password: ''
    })

    function onSubmitForm (event){
        event.preventDefault()
        console.log(formState)
    }

    return (
        <div>
            <h1>Inicia sesion en nuestra app</h1>
            <form onSubmit={onSubmitForm}>
                <div>
                    <label htmlFor="email">Ingrese su email:</label>
                    <input 
                        type="email" 
                        id='email' 
                        name='email' 
                        value={formState.email}
                        onChange={onChangeInput}
                    />
                </div>
                <div>
                    <label htmlFor="password">Ingrese su contraseña:</label>
                    <input 
                        type="password" 
                        id='password' 
                        name='password' 
                        value={formState.password}
                        onChange={onChangeInput}
                    />
                </div>
                <button type='submit'>Iniciar sesion</button>
            </form>
        </div>
    )
}
