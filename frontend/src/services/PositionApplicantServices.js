/**
 * Position and Applicant Services Module
 * - Manages employer job positions and applicant tracking
 * - Handles CRUD operations for positions and applicants (subcollection)
 * - Supports applicant ranking system with automatic conflict resolution
 * - Manages position and applicant status updates
 * - Integrates with Firebase Firestore for data persistence
 * - Includes email tracking for applicant account verification
 * @module positionApplicantServices
 * @author Christopher Thomson, Bentley Chai
 * @version 1.0.0
 */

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
 *  create new Position
 */
export async function createPosition(userId, positionData){
    try {
        const docRef = await addDoc(collection(db, 'positions'), {
            userId: userId,
            company: positionData.company,
            industry: positionData.industry || '',
            position: positionData.position,
            positionLevel: positionData.positionLevel,
            datePosted: Timestamp.now(),
            salaryMin: positionData.salaryMin || 0,
            salaryMax: positionData.salaryMax || 0,
            notes: positionData.notes || '',
            status: positionData.status,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
        });

        return { success: true, id: docRef.id};
    } catch (error) {
        console.error('Error creating position:', error);
        return { success: false, error: error.message};
    }
}

/**
 *  create new applicant
 *  automatically assigns rank as the last position
 */
export async function createApplicant(userId, posID, applicantData){
    try {
        const parent = doc(db, "positions", posID);
        
        const docRef = await addDoc(collection(parent, 'applicants'), {
            userId: userId,
            posId: posID,
            name: applicantData.name,
            email: applicantData.email || '',
            rank: applicantData.rank || 1,
            dateApplied: Timestamp.now(),
            askingSalaryMin: applicantData.askingSalaryMin || 0,
            askingSalaryMax: applicantData.askingSalaryMax || 0,
            connections: applicantData.connections || 'None',
            notes: applicantData.notes || '',
            status: applicantData.status,
            interviewDate: applicantData.interviewDate,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
        });

        return { success: true, id: docRef.id};
    } catch (error) {
        console.error('Error creating applicant:', error);
        return { success: false, error: error.message};
    }
}


/**
 *  get all Positions for a user
 */
export async function getUserPositions(userId){
    try {
        const q = query(
            collection(db, 'positions'),
            where('userId', "==", userId),
            orderBy('datePosted', 'asc')
        );

        const querySnapshot = await getDocs(q);
        const positions = []

        querySnapshot.forEach((doc) => {
            positions.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return { success: true, positions};
    } catch (error) {
        console.error('Error getting positions:', error);
        return { success: false, error: error.message, positions: [] };       
    }
}

/**
 *  get all applicants for a Positions
 */
export async function getPositionApplicants(userId, posId){
    try {
        const parent = doc(db, "positions", posId);
        const q = query(
            collection(parent, 'applicants'),
            where('userId', "==", userId),
//            where('posId', "==", posId),
            orderBy('dateApplied', 'asc')
        );

        const querySnapshot = await getDocs(q);
        const applicants = []

        querySnapshot.forEach((doc) => {
            applicants.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return { success: true, applicants};
    } catch (error) {
        console.error('Error getting applicants:', error);
        return { success: false, error: error.message, applicants: [] };       
    }
}

/**
 *  update position status
 */
export async function updatePositionStatus(positionId, newStatus){
    try {
        const appRef = doc(db, 'positions', positionId);
        await updateDoc(appRef, {
            status: newStatus,
            updatedAt: Timestamp.now()
        });

        return { success: true };
    } catch (error) {
        console.error('Error updating status:', error);
        return { success: false, error: error.message };
    }
}

/**
 *  update applicant status
 */
export async function updateApplicantStatus(applicantId, posId, newStatus){
    try {
        const parent = doc(db, "positions", posId);
        const appRef = doc(parent, 'applicants', applicantId);
        await updateDoc(appRef, {
            status: newStatus,
            interviewDate: '',
            updatedAt: Timestamp.now()
        });

        return { success: true };
    } catch (error) {
        console.error('Error updating status:', error);
        return { success: false, error: error.message };
    }
}

/**
 *  update applicant rank
 *  ensures no duplicate ranks by swapping with applicant that has the target rank
 */
export async function updateApplicantRank(userId, applicantId, posId, newRank, oldRank){
    try {
        const parent = doc(db, "positions", posId);
        
        // get all applicants to check for rank conflicts
        const applicantsResult = await getPositionApplicants(userId, posId);
        
        if (applicantsResult.success) {
            const applicants = applicantsResult.applicants;
            
            // find if another applicant has the target rank
            const conflictingApplicant = applicants.find(
                app => app.id !== applicantId && app.rank === newRank
            );
            
            // if there's a conflict, swap the ranks
            if (conflictingApplicant) {
                const conflictRef = doc(parent, 'applicants', conflictingApplicant.id);
                await updateDoc(conflictRef, {
                    rank: oldRank,
                    updatedAt: Timestamp.now()
                });
            }
        }
        
        // update the selected applicant's rank
        const appRef = doc(parent, 'applicants', applicantId);
        await updateDoc(appRef, {
            rank: newRank,
            updatedAt: Timestamp.now()
        });

        return { success: true };
    } catch (error) {
        console.error('Error updating rank:', error);
        return { success: false, error: error.message };
    }
}

/**
 *  updates applicant information. If rank is changed, handles rank conflicts.
 */
export async function updateApplicant(userId, applicantId, posId, applicantData){
    try {
        const parent = doc(db, "positions", posId);
        const appRef = doc(parent, 'applicants', applicantId);
        
        // build update object
        const updateData = {
            updatedAt: Timestamp.now()
        };
        
        if (applicantData.name !== undefined) updateData.name = applicantData.name;
        if (applicantData.email !== undefined) updateData.email = applicantData.email;
        if (applicantData.status !== undefined) updateData.status = applicantData.status;
        updateData.interviewDate = applicantData.interviewDate;
        if (applicantData.connections !== undefined) updateData.connections = applicantData.connections;
        if (applicantData.askingSalaryMin !== undefined) updateData.askingSalaryMin = applicantData.askingSalaryMin;
        if (applicantData.askingSalaryMax !== undefined) updateData.askingSalaryMax = applicantData.askingSalaryMax;
        if (applicantData.notes !== undefined) updateData.notes = applicantData.notes;
        
        // if rank is changing, handle rank conflicts
        if (applicantData.rank !== undefined && applicantData.oldRank !== undefined) {
            const applicantsResult = await getPositionApplicants(userId, posId);
            
            if (applicantsResult.success) {
                const applicants = applicantsResult.applicants;
                
                // find if another applicant has the target rank
                const conflictingApplicant = applicants.find(
                    app => app.id !== applicantId && app.rank === applicantData.rank
                );
                
                // if there's a conflict, swap the ranks
                if (conflictingApplicant) {
                    const conflictRef = doc(parent, 'applicants', conflictingApplicant.id);
                    await updateDoc(conflictRef, {
                        rank: applicantData.oldRank,
                        updatedAt: Timestamp.now()
                    });
                }
            }
            
            updateData.rank = applicantData.rank;
        }
        
        await updateDoc(appRef, updateData);

        return { success: true };
    } catch (error) {
        console.error('Error updating applicant:', error);
        return { success: false, error: error.message };
    }
}

/**
 *  delete position
 */
export async function deletePosition(positionId){
    try {
        await deleteDoc(doc(db, 'positions', positionId));
        return { success: true };
    } catch (error) {
        console.error('Error deleting position:', error);
        return { success: false, error: error.message };
    }
}

/**
 *  delete applicant
 */
export async function deleteApplicant(applicantId, posId){
    try {
        const parent = doc(db, "positions", posId);
        await deleteDoc(doc(parent, 'applicants', applicantId));
        return { success: true };
    } catch (error) {
        console.error('Error deleting applicant:', error);
        return { success: false, error: error.message };
    }
}