import React, { useState } from 'react';
import {signInWithGoogle, signInWithEmail, forgetPassword} from '../../models/authentication/loginSlice';
import {FcGoogle} from 'react-icons/fc';
import "../../styles/LoginRegister.css";

export function LoginView(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleEmailLogin(){
        await signInWithEmail(email, password);
    }
    async function handleGoogleLogin (){
        await signInWithGoogle();
    }
    function handleEmailChange(e){
        setEmail(e.target.value);
    }
    function handlePasswordChange(e){
        setPassword(e.target.value);
    }
    async function handleForgetPassword(){
        if(!email){
            alert('Please enter your email');
        }else{
            await forgetPassword(email);
            alert('Email has been sent to reset password');
        }
    }
    

    return(
        <div className="form">
            <div className="input-form">
                <div className="input-hint">Email</div>
                <input
                    value={email}
                    onChange={handleEmailChange}
                    className="input-field"
                />
                <div className="input-hint">Password</div>
                <input
                    type="password"
                    value={password}
                    className="input-field"
                    onChange={handlePasswordChange}
                />
            </div>
            <div className="button-form">
            <button onClick={handleEmailLogin} className="email-login">Login</button>

            <button onClick={handleGoogleLogin} className="google-login">
                <FcGoogle size={20} />
                Login with Google
            </button>
            </div>
        <button onClick={handleForgetPassword} className="forgot-password">
            Forgot password?
        </button>
    </div>
    )
}