import React, { useState } from 'react';
import LoginView from '../views/LoginRegister/LoginView.jsx';
import RegisterView from '../views/LoginRegister/RegisterView.jsx';
import { signInWithGoogle } from '../models/authentication/loginSlice';

export function AuthPresenter() {
    const [isLogin, setIsLogin] = useState(true);
    
    return(
        <div className='container'>
            <div className='tableBar'>
                <button
                    onClick={()=> setIsLogin(true)}
                    className={isLogin ? 'buttonActive' : 'buttonInactive'}
                >
                    Login
                </button>
                <button
                    onClick={()=> setIsLogin(false)}
                    className={!isLogin ? 'buttonActive' : 'buttonInactive'}
                >
                    Register
                </button>
            </div>
            {isLogin ? <LoginView/> : <RegisterView/>}
            //TODO:complete the Loginview and RegisterView with Login function and Register function
            <button
                className='buttonGoogle'
                onClick={ signInWithGoogle}
            >
                Sign in with Google
            </button>
        </div>
    );
}

export default function LoginRegisterPresenter() {
    return (
        <div style={{
            border: '1px solid black',
            padding: '10px',
            backgroundColor: '#f0f0f0',
            width: '200px'
        }}>
            This is LoginRegisterPresenter
        </div>
    );
}