import React, { useEffect, useState } from 'react';
import { LoginView } from '../views/LoginRegister/LoginView.jsx';
import { RegisterView } from '../views/LoginRegister/RegisterView.jsx';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import "../styles/LoginRegister.css";

export default function LoginRegisterPresenter() {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();
    const isLogged = useSelector((state) => state.login.isLogged);
    const isRegistered = useSelector((state) => state.login.isRegistered);
    
    useEffect(() => {
        if (isLogged) {
            navigate('/me');
        }
    }, [isLogged, navigate]);

    useEffect(() => {
        if (isRegistered) {
            alert('Registration successful! You can now login.');
            setIsLogin(true);
        }
    },[isRegistered]);

    return(
        <div className='loginRegister-box'>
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
        </div>
    );
}