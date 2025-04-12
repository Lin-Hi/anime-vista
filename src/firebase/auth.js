import {initializeApp} from 'firebase/app';
import {getAuth, onAuthStateChanged} from 'firebase/auth';
import {firebaseConfig} from './config.js';
import { action } from "mobx";

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Initialize Firebase Authentication
export function observeAuthState(model) {
    onAuthStateChanged(auth, action(function(user) {
        setUser(user);
        setReady(false);

        if (user) {
            console.log('User is signed in:', user);
            setReady(true);
        }
    }));

    const setUser = action(function(user) {
        model.user = user;
    });

    const setReady = action(function(ready) {
        model.ready = ready;
    });
}
