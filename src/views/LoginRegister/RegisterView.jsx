import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { register } from '../../models/authentication/loginSlice';
import "../../styles/LoginRegister.css";


export function RegisterView(){
    const dispatch = useDispatch();
    const [username, setUsername] = useState(''); //display name in firebase
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    async function handleRegister(){
        if(!username || !email || !password || !confirmPassword){
            alert('Please fill in all fields');
            return;
        }
        if(password !== confirmPassword){
            alert('Passwords do not match with confirm password');
            return;
        }
        dispatch(register({ username, email, password }));
    }
    function handleUsernameChange(e){
        setUsername(e.target.value);
    }
    function handleEmailChange(e){
        setEmail(e.target.value);
    }
    function handlePasswordChange(e){
        setPassword(e.target.value);
    }
    function handleConfirmPasswordChange(e){
        setConfirmPassword(e.target.value);
    }

    return(
        <div className="form">
            <div className="input-form">
                <div className="input-hint">Username</div>
                <input
                    value={username}
                    className="input-field"
                    onChange={handleUsernameChange}
                />
                <div className="input-hint">Email</div>
                <input
                    value={email}
                    className="input-field"
                    onChange={handleEmailChange}
                />
                <div className="input-hint">Password</div>
                <input
                    type="password"
                    value={password}
                    className="input-field"
                    onChange={handlePasswordChange}
                />
                <div className="input-hint">Confirm Password</div>
                <input
                    type="password"
                    value={confirmPassword}
                    className="input-field"
                    onChange={handleConfirmPasswordChange}
                />
                </div>
            <div className="button-form">
                <button onClick={handleRegister} className="email-login">Register</button>
            </div>


        </div>
    )
}