import { observable, runInAction } from 'mobx';
const provider = new GoogleAuthProvider();
import { auth } from '../../firebase/auth.js';
import {
    GoogleAuthProvider,
    signInWithPopup,
    signInWithEmailAndPassword
} from 'firebase/auth'

export const loginState = observable({
    error: null,
    isLogged: false,
})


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
export async function signOut(){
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