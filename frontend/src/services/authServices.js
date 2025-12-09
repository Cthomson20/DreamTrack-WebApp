/**
 * Authentication Services Module
 * - Manages user authentication and authorization
 * - Handles user registration, login, and logout operations
 * - Integrates with Firebase Authentication and Firestore
 * - Provides role-based access control (admin, employer, job seeker)
 * - Monitors authentication state changes
 * - Supports user profile management and role verification
 * @module authServices
 * @author Christopher Thomson
 * @version 1.0.0
 */

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase-config';

/**
 *  registering New User
 */

export async function register(email, password, name, role, firstName='', lastName='', companyName = null) {
    try {
        // create auth user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // update display name
        await updateProfile(user, {displayName: name});

        // create user document data
        const userData = {
            email: email,
            name: name,
            firstName: firstName,
            lastName: lastName,
            role: role, // jobseeker, employer, admin
            createdAt: new Date(),
            updatedAt: new Date(),
            isActive: true
        };

        // add company name if employer
        if (role === 'employer' && companyName) {
            userData.companyName = companyName;
        }

        // create user documents in db
        await setDoc(doc(db, 'users', user.uid), userData);

        return { success: true, user};
    } catch (error){
        console.error('Registration error:', error);
        return { success: false, error: error.message};
    }
}

/**
 *  login existing User
 */
export async function login(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // get user role from the db
        const userDoc = await getDoc(doc(db, 'users', user.uid));

        if(!userDoc.exists()) {
            throw new Error('User data not found');
        }

        const userData = userDoc.data();

        return {
            success: true,
            user: {
                uid: user.uid,
                email: user.email,
                name: user.displayName,
                role: userData.role,
                companyName: userData.companyName || null
            }
        };
    } catch (error) {
        console.error('Login error:', error);

        // error message for user
        let message = error.message;
        if (error.code === 'auth/user-not-found') {
            message = 'No account found with this email';
        } else if (error.code === 'auth/wrong-password') {
            message = 'Incorrect password';
        } else if (error.code === 'auth/invalid-email') {
            message = 'Invalid email address';
        }

        return { success: false, error: message };
    }
}

/**
 *  log out current user
 */

export async function logout(){
    try {
        await signOut(auth);
        return { success: true };
    } catch (error) {
        console.error('Logout error', error);
        return { success: false, error: error.message}
    }
}

/**
 * get current user with role
 */
export async function getCurrentUser() {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, async(user) => {
            unsubscribe();

            if (user) {
                // get role from db
                const userDoc = await getDoc(doc(db, 'users', user.uid));

                if (userDoc.exists()) {
                    const userData = userDoc.data();
                    resolve({
                        uid: user.uid,
                        email: user.email,
                        name:user.displayName,
                        role: userData.role,
                        companyName: userData.companyName || null
                    });
                } else {
                    resolve(null);
                }
            } else {
                resolve(null);
            }
        });
    });
}

/**
 * listen to auth changes
 */

export function onAuthChange(callback) {
    return onAuthStateChanged(auth, async (user) => {
        if (user) {
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data();
                callback ({
                    uid: user.uid,
                    email: user.email,
                    name: user.displayName,
                    role: userData.role,
                    companyName: userData.companyName || null
                })
            } else {
                callback(null);
            }
        } else {
            callback(null);
        }
    });
}

/**
 * check if user has specific role
 */
export function hasRole(user, requiredRole) {
  return user && user.role === requiredRole;
}

/**
 * check if user is admin
 */
export function isAdmin(user) {
  return hasRole(user, 'admin');
}

/**
 * check if user is employer
 */
export function isEmployer(user) {
  return hasRole(user, 'employer');
}

/**
 * check if user is job seeker
 */
export function isJobSeeker(user) {
  return hasRole(user, 'jobseeker');
}