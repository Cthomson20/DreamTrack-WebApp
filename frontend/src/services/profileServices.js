/**
 * Profile Services Module
 * - Manages user profile updates for all user roles
 * - Handles job seeker profile updates (personal info, education, experience)
 * - Handles employer profile updates (company info, position, description)
 * - Provides universal password change functionality with re-authentication
 * - Integrates with Firebase Authentication and Firestore
 * - Includes validation and error handling for all operations
 * @module profileServices
 * @author Christopher Thomson, Bentley Chai
 * @version 1.0.0
 */

import { auth, db } from '../firebase-config.js';
import { updatePassword, EmailAuthProvider, reauthenticateWithCredential, updateProfile } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';

/**
 * Handle password change for the current user
 * @param {string} currentPassword - The user's current password
 * @param {string} newPassword - The new password to set
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function handleJobseekerProfileUpdate(
    userId, 
    firstName, 
    lastName, 
    phone, 
    location, 
    headline, 
    bio, 
    educationEntries, 
    experienceEntries, 
    showMessage
) {
    try {
        const name = `${firstName} ${lastName}`;
        const user = auth.currentUser;

        // update firebase auth profile
        await updateProfile(user, {
            displayName: name
        });

        // update firestore user document
        await updateDoc(doc(db, 'users', userId), {
            name,
            phone,
            location,
            headline,
            bio,
            education: educationEntries,
            experience: experienceEntries,
            updatedAt: new Date().toISOString()
        });

        showMessage('profile-message', 'Profile updated successfully!', 'success');
    } catch (error) {
        console.error('Error updating profile:', error);
        showMessage('profile-message', `Error updating profile: ${error.message}`, 'error');
    }
}

/**
 * handles employer profile updates
 * @param {string} userId 
 * @param {string} firstName 
 * @param {string} lastName 
 * @param {string} companyName 
 * @param {string} position 
 * @param {string} description 
 * @param {string} companySize 
 * @param {string} industry 
 * @param {string} website 
 * @param {Function} showMessage 
 */
export async function handleEmployerProfileUpdate(
    userId, 
    firstName, 
    lastName, 
    companyName,
    position,
    description,
    companySize,
    industry,
    website,
    showMessage
) {
    try {
        const name = `${firstName} ${lastName}`;
        const user = auth.currentUser;

        // update firebase auth profile
        await updateProfile(user, {
            displayName: name
        });

        // update firestore user document
        await updateDoc(doc(db, 'users', userId), {
            name,
            firstName,
            lastName,
            companyName,
            position,
            description,
            companySize,
            industry,
            website,
            updatedAt: new Date().toISOString()
        });

        showMessage('profile-message', 'Profile updated successfully!', 'success');
    } catch (error) {
        console.error('Error updating profile:', error);
        showMessage('profile-message', `Error updating profile: ${error.message}`, 'error');
    }
}


/**
 * handling the universal password change for all role types
 * @param {*} currentPassword 
 * @param {*} newPassword 
 * @param {*} confirmPassword 
 * @param {*} showMessage 
 * @returns 
 */
export async function handlePasswordChange(currentPassword, newPassword, confirmPassword, showMessage) {
    if (newPassword !== confirmPassword){
        showMessage('password-message', 'New passwords do not match', 'error');
        return;
    }

    if (newPassword.length < 6) {
        showMessage('password-message', 'New password must be at least 6 characters', 'error');
        return;
    }

    if (currentPassword === newPassword){
        showMessage('password-message', 'New password must be different from current password', 'error');
        return;
    }

    try {
        const user = auth.currentUser;

        // re-auth current user
        const credential = EmailAuthProvider.credential(
            user.email,
            currentPassword
        );

        await reauthenticateWithCredential(user, credential);

        // update password
        await updatePassword(user, newPassword);

        showMessage('password-message', 'Password changed successfully', 'success');
        
        // clear form
        document.getElementById('password-form').reset();
    } catch (error) {
        console.error('Error changing passwords', error)

        let errorMessage = 'Error changing password';
        if (error.code == 'auth/wrong-password') {
            errorMessage = 'Current password is incorrect';
        } else if (error.code == 'auth/weak-password') {
            errorMessage = 'New password is too weak';
        } else {
            errorMessage = error.message;
        }

        showMessage('password-message', errorMessage, 'error')
    }
}
