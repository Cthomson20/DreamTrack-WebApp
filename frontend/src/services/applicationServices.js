/**
 * Application Services Module
 * - Provides CRUD operations for job applications
 * - Manages application data in Firestore database
 * - Handles application creation, retrieval, updates, and deletion
 * - Integrates with Firebase Firestore for data persistence
 * - Supports status updates and user-specific queries
 * @module applicationServices
 * @author Christopher Thomson, Bentley Chai
 * @version 1.0.0
 */

// firestore api functions
import { 
    collection, 
    addDoc, 
    getDocs, 
    getDoc, 
    doc, 
    updateDoc, 
    deleteDoc, 
    query, 
    where, 
    orderBy, 
    Timestamp,
    QuerySnapshot
} from "firebase/firestore";
import { db } from '../firebase-config';

/**
 *  create new application
 */
export async function createApplication(userId, applicationData){
    try {
        const docRef = await addDoc(collection(db, 'applications'), {
            userId: userId,
            company: applicationData.company,
            industry: applicationData.industry || '',
            position: applicationData.position,
            positionLevel: applicationData.positionLevel,
            location: applicationData.location,
            dateApplied: Timestamp.now(),
            connections: applicationData.connections || 'None',
            salaryMin: applicationData.salaryMin || 0,
            salaryMax: applicationData.salaryMax || 0,
            notes: applicationData.notes || '',
            platformUsed: applicationData.platformUsed,
            status: applicationData.status,
            interviewDate: applicationData.interviewDate,
            latestWord: applicationData.latestWord || '',
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
        });

        return { success: true, id: docRef.id};
    } catch (error) {
        console.error('Error creating application:', error);
        return { success: false, error: error.message};
    }
}

/**
 *  get all applications for a user
 */
export async function getUserApplications(userId){
    try {
        const q = query(
            collection(db, 'applications'),
            where('userId', "==", userId),
            orderBy('dateApplied', 'asc')
        );

        const querySnapshot = await getDocs(q);
        const applications = []

        querySnapshot.forEach((doc) => {
            applications.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        return { success: true, applications};
    } catch (error) {
        console.error('Error getting applications:', error);
        return { success: false, error: error.message, applications: [] };       
    }
}

/**
 *  update application status
 */
export async function updateApplicationStatus(applicationId, newStatus, newInterviewDate){
    try {
        const appRef = doc(db, 'applications', applicationId);
        await updateDoc(appRef, {
            status: newStatus,
            interviewDate: newInterviewDate,
            updatedAt: Timestamp.now()
        });

        return { success: true };
    } catch (error) {
        console.error('Error updating status:', error);
        return { success: false, error: error.message };
    }
}

/**
 *  delete application
 */
export async function deleteApplication(applicationId){
    try {
        await deleteDoc(doc(db, 'applications', applicationId));
        return { success: true };
    } catch (error) {
        console.error('Error deleting application:', error);
        return { success: false, error: error.message };
    }
}