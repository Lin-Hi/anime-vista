import { observable, runInAction } from 'mobx';
import { auth, } from '../../firebase/auth.js';
import { signInWithPopup, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, GoogleAuthProvider } from 'firebase/auth';
const provider = new GoogleAuthProvider();

export const loginState = observable({
    error: null,
    isLogged: false,
})

export async function register(username, email, password){
    try{
        const unNamedUser = await auth.createUserWithEmailAndPassword(auth, email, password);//register user
        const user = unNamedUser.user;
        //update user profile with username
        await user.updateProfile({
            displayName: username,
        });
        runInAction(() => {
            loginState.isLogged = true;
            loginState.error = null;
        });
    }catch(error){
        runInAction(() => {
            loginState.error = error.message;
        });
    }
}
export async function signInWithGoogle(){
    try{
        signInWithPopup(auth, provider);
        runInAction(() => {
            loginState.isLogged = true;
            loginState.error = null;
        });
    }catch(error){
        runInAction(() => {
            loginState.error = error.message;
        });
    }
}
export async function signInWithEmail(email, password){
    signInWithEmailAndPassword(auth, email, password).then(() => {
        runInAction(() => {
            loginState.isLogged = true;
            loginState.error = null;
        });
    }
    ).catch((error) => {
        runInAction(() => {
            loginState.error = error.message;
        });
    });
}
export async function forgetPassword(email){
    sendPasswordResetEmail(auth, email).then(() => {
        runInAction(() => {
            loginState.error = null;
        });
    }
    ).catch((error) => {
        runInAction(() => {
            loginState.error = error.message;
        });
    });
}
export async function signout(){
    signOut(auth).then(() => {
        runInAction(() => {
            loginState.isLogged = false;
            loginState.error = null;
        });
    }
    ).catch((error) => {
        runInAction(() => {
            loginState.error = error.message;
        });
    });
}