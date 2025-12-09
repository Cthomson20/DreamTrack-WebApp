/**
 * DreamTrack Database Seeding Script
 * 
 * This script populates the Firestore database with test data.
 * Run this after setting up your Firebase project.
 * 
 * Usage:
 *   node database/seedData.js
 * 
 * @author Christopher Thomson
 * @version 1.0.0
 */

import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc, addDoc, collection, Timestamp } from "firebase/firestore"; 
import { firebaseConfig } from "./firebase-config-node.js";


// initialize firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ========================= Test Data ========================= //

const testUsers = [
  {
    email: 'jobseeker1@test.com',
    password: 'password123',
    firstName: 'Alice',
    lastName: 'Johnson',
    role: 'jobseeker',
    phone: '403-555-0101',
    location: 'Calgary, AB',
    headline: 'Recent Computer Science Graduate',
    bio: 'Passionate about software development and eager to contribute to innovative projects.'
  },
  {
    email: 'jobseeker2@test.com',
    password: 'password123',
    firstName: 'Bob',
    lastName: 'Smith',
    role: 'jobseeker',
    phone: '403-555-0102',
    location: 'Toronto, ON',
    headline: 'Marketing Professional',
    bio: 'Experienced marketer with 5 years in digital marketing and social media management.'
  },
  {
    email: 'jobseeker3@test.com',
    password: 'password123',
    firstName: 'Carol',
    lastName: 'Williams',
    role: 'jobseeker',
    phone: '403-555-0103',
    location: 'Vancouver, BC',
    headline: 'UX/UI Designer',
    bio: 'Creative designer focused on user-centered design and accessibility.'
  },
  {
    email: 'employer1@test.com',
    password: 'password123',
    firstName: 'David',
    lastName: 'Brown',
    role: 'employer',
    companyName: 'Tech Solutions Inc.',
    position: 'Hiring Manager',
    industry: 'Technology',
    companySize: '201-500 employees',
    website: 'https://techsolutions.example.com'
  },
  {
    email: 'employer2@test.com',
    password: 'password123',
    firstName: 'Emily',
    lastName: 'Davis',
    role: 'employer',
    companyName: 'Creative Designs Ltd.',
    position: 'Talent Acquisition Specialist',
    industry: 'Design',
    companySize: '51-200 employees',
    website: 'https://creativedesigns.example.com'
  },
  {
    email: 'admin@test.com',
    password: 'password123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin'
  }
];

const testApplications = [
    // Alice's applications
  {
    userEmail: 'jobseeker1@test.com',
    company: 'Google',
    industry: 'Technology',
    position: 'Software Engineer',
    positionLevel: 'entry',
    location: 'Mountain View, CA',
    status: 'interview',
    interviewDate: '2025-12-10',
    platformUsed: 'linkedin',
    connections: 'John Doe (Alumni)',
    salaryMin: 80000,
    salaryMax: 100000,
    notes: 'Really excited about this opportunity. Great company culture.',
    latestWord: 'Phone screen scheduled for next week',
    daysAgo: 5
  },
  {
    userEmail: 'jobseeker1@test.com',
    company: 'Microsoft',
    industry: 'Technology',
    position: 'Junior Developer',
    positionLevel: 'entry',
    location: 'Seattle, WA',
    status: 'applied',
    platformUsed: 'company-website',
    connections: 'None',
    salaryMin: 75000,
    salaryMax: 95000,
    notes: 'Applied through their careers page',
    latestWord: '',
    daysAgo: 3
  },
  {
    userEmail: 'jobseeker1@test.com',
    company: 'Amazon',
    industry: 'Technology',
    position: 'Software Development Engineer',
    positionLevel: 'entry',
    location: 'Seattle, WA',
    status: 'rejected',
    platformUsed: 'indeed',
    connections: 'None',
    salaryMin: 90000,
    salaryMax: 110000,
    notes: 'Did not pass technical assessment',
    latestWord: 'Received rejection email',
    daysAgo: 15
  },
  {
    userEmail: 'jobseeker1@test.com',
    company: 'Shopify',
    industry: 'E-commerce',
    position: 'Frontend Developer',
    positionLevel: 'entry',
    location: 'Ottawa, ON',
    status: 'screening',
    platformUsed: 'linkedin',
    connections: 'Sarah Lee (Bootcamp)',
    salaryMin: 70000,
    salaryMax: 85000,
    notes: 'Great remote-first culture',
    latestWord: 'Completed initial screening call',
    daysAgo: 8
  },
  {
    userEmail: 'jobseeker1@test.com',
    company: 'Tech Solutions Inc.',
    industry: 'Technology',
    position: 'Full Stack Developer',
    positionLevel: 'mid',
    location: 'Calgary, AB',
    status: 'interview',
    interviewDate: '2025-12-15',
    platformUsed: 'linkedin',
    connections: 'John Smith (LinkedIn)',
    salaryMin: 80000,
    salaryMax: 100000,
    notes: 'Great opportunity for full stack work with React and Node.js',
    latestWord: 'Interview scheduled, they loved my portfolio',
    daysAgo: 8
  },
  
  // Bob's applications
  {
    userEmail: 'jobseeker2@test.com',
    company: 'HubSpot',
    industry: 'Marketing Technology',
    position: 'Digital Marketing Specialist',
    positionLevel: 'mid',
    location: 'Remote',
    status: 'offer',
    interviewDate: '2025-11-25',
    platformUsed: 'linkedin',
    connections: 'Former colleague',
    salaryMin: 65000,
    salaryMax: 80000,
    notes: 'Amazing team and great benefits',
    latestWord: 'Offer received! Negotiating salary',
    daysAgo: 12
  },
  {
    userEmail: 'jobseeker2@test.com',
    company: 'Salesforce',
    industry: 'Technology',
    position: 'Marketing Manager',
    positionLevel: 'mid',
    location: 'Toronto, ON',
    status: 'interview',
    interviewDate: '2025-12-08',
    platformUsed: 'glassdoor',
    connections: 'None',
    salaryMin: 75000,
    salaryMax: 90000,
    notes: 'Second round interview scheduled',
    latestWord: 'Preparing case study presentation',
    daysAgo: 6
  },
  {
    userEmail: 'jobseeker2@test.com',
    company: 'Adobe',
    industry: 'Technology',
    position: 'Senior Marketing Analyst',
    positionLevel: 'senior',
    location: 'San Jose, CA',
    status: 'applied',
    platformUsed: 'company-website',
    connections: 'None',
    salaryMin: 80000,
    salaryMax: 100000,
    notes: 'Dream company!',
    latestWord: '',
    daysAgo: 2
  },
  {
    userEmail: 'jobseeker2@test.com',
    company: 'Tech Solutions Inc.',
    industry: 'Technology',
    position: 'Senior Frontend Engineer',
    positionLevel: 'senior',
    location: 'Calgary, AB',
    status: 'interview',
    interviewDate: '2025-12-12',
    platformUsed: 'linkedin',
    connections: 'LinkedIn',
    salaryMin: 75000,
    salaryMax: 90000,
    notes: 'Interested in transitioning more into technical marketing and frontend work',
    latestWord: 'Second interview scheduled',
    daysAgo: 3
  },
  
  // Carol's applications
  {
    userEmail: 'jobseeker3@test.com',
    company: 'Airbnb',
    industry: 'Travel',
    position: 'UX Designer',
    positionLevel: 'mid',
    location: 'San Francisco, CA',
    status: 'screening',
    platformUsed: 'referral',
    connections: 'Design mentor',
    salaryMin: 85000,
    salaryMax: 105000,
    notes: 'Portfolio review scheduled',
    latestWord: 'Design team loved my case studies',
    daysAgo: 4
  },
  {
    userEmail: 'jobseeker3@test.com',
    company: 'Figma',
    industry: 'Design Technology',
    position: 'Product Designer',
    positionLevel: 'mid',
    location: 'Remote',
    status: 'applied',
    platformUsed: 'company-website',
    connections: 'None',
    salaryMin: 80000,
    salaryMax: 95000,
    notes: 'Love their product!',
    latestWord: '',
    daysAgo: 1
  },
  {
    userEmail: 'jobseeker3@test.com',
    company: 'Spotify',
    industry: 'Music Technology',
    position: 'UI Designer',
    positionLevel: 'mid',
    location: 'New York, NY',
    status: 'rejected',
    platformUsed: 'linkedin',
    connections: 'None',
    salaryMin: 75000,
    salaryMax: 90000,
    notes: 'Strong competition',
    latestWord: 'Position filled internally',
    daysAgo: 20
  },
  {
    userEmail: 'jobseeker3@test.com',
    company: 'Creative Designs Ltd.',
    industry: 'Design',
    position: 'UX/UI Designer',
    positionLevel: 'mid',
    location: 'Vancouver, BC',
    status: 'screening',
    platformUsed: 'referral',
    connections: 'Design mentor',
    salaryMin: 85000,
    salaryMax: 105000,
    notes: 'Perfect fit for my user-centered design skills',
    latestWord: 'Portfolio review went well, they loved my case studies',
    daysAgo: 7
  }
];

// Employer positions data
const testPositions = [
  // Tech Solutions Inc. positions
  {
    employerEmail: 'employer1@test.com',
    company: 'Tech Solutions Inc.',
    industry: 'Technology',
    position: 'Full Stack Developer',
    positionLevel: 'mid',
    status: 'open',
    salaryMin: 70000,
    salaryMax: 95000,
    notes: 'Looking for someone with React and Node.js experience',
    daysAgo: 10,
    applicants: [
      {
        name: 'Alice Johnson',
        email: 'jobseeker1@test.com',
        status: 'interview',
        interviewDate: '2025-12-15',
        rank: 1,
        connections: 'John Smith (LinkedIn)',
        askingSalaryMin: 80000,
        askingSalaryMax: 100000,
        notes: 'Strong portfolio, excellent React skills. Recent CS graduate.',
        daysAgo: 8
      },
      {
        name: 'Michael Chen',
        email: 'michael.chen@email.com',
        status: 'screening',
        rank: 2,
        connections: 'None',
        askingSalaryMin: 70000,
        askingSalaryMax: 85000,
        notes: 'Good backend experience',
        daysAgo: 6
      },
      {
        name: 'Emily Rodriguez',
        email: 'emily.rodriguez@email.com',
        status: 'applied',
        rank: 3,
        connections: 'Former colleague',
        askingSalaryMin: 80000,
        askingSalaryMax: 95000,
        notes: 'Recent bootcamp grad with impressive projects',
        daysAgo: 3
      }
    ]
  },
  {
    employerEmail: 'employer1@test.com',
    company: 'Tech Solutions Inc.',
    industry: 'Technology',
    position: 'Senior Frontend Engineer',
    positionLevel: 'senior',
    status: 'open',
    salaryMin: 100000,
    salaryMax: 130000,
    notes: 'Need 5+ years experience with modern frameworks',
    daysAgo: 5,
    applicants: [
      {
        name: 'David Kim',
        email: 'david.kim@email.com',
        status: 'offer',
        interviewDate: '2025-11-28',
        rank: 1,
        connections: 'Referral from CTO',
        askingSalaryMin: 115000,
        askingSalaryMax: 130000,
        notes: 'Excellent candidate, extended offer',
        daysAgo: 4
      },
      {
        name: 'Bob Smith',
        email: 'jobseeker2@test.com',
        status: 'interview',
        interviewDate: '2025-12-12',
        rank: 2,
        connections: 'LinkedIn',
        askingSalaryMin: 75000,
        askingSalaryMax: 90000,
        notes: 'Great marketing experience, 5 years in digital marketing',
        daysAgo: 3
      }
    ]
  },
  {
    employerEmail: 'employer1@test.com',
    company: 'Tech Solutions Inc.',
    industry: 'Technology',
    position: 'DevOps Engineer',
    positionLevel: 'mid',
    status: 'filled',
    salaryMin: 85000,
    salaryMax: 110000,
    notes: 'Position filled with excellent candidate',
    daysAgo: 30,
    applicants: [
      {
        name: 'Alex Thompson',
        email: 'alex.thompson@email.com',
        status: 'offer',
        interviewDate: '2025-11-01',
        rank: 1,
        connections: 'None',
        askingSalaryMin: 90000,
        askingSalaryMax: 105000,
        notes: 'Accepted offer, starts next month',
        daysAgo: 28
      }
    ]
  },
  // Creative Designs Ltd. positions
  {
    employerEmail: 'employer2@test.com',
    company: 'Creative Designs Ltd.',
    industry: 'Design',
    position: 'UX/UI Designer',
    positionLevel: 'mid',
    status: 'open',
    salaryMin: 65000,
    salaryMax: 85000,
    notes: 'Portfolio review required',
    daysAgo: 12,
    applicants: [
      {
        name: 'Olivia Brown',
        email: 'olivia.brown@email.com',
        status: 'interview',
        interviewDate: '2025-12-06',
        rank: 1,
        connections: 'Design conference networking',
        askingSalaryMin: 70000,
        askingSalaryMax: 82000,
        notes: 'Outstanding portfolio, strong Figma skills',
        daysAgo: 10
      },
      {
        name: 'Carol Williams',
        email: 'jobseeker3@test.com',
        status: 'screening',
        rank: 2,
        connections: 'Design mentor',
        askingSalaryMin: 85000,
        askingSalaryMax: 105000,
        notes: 'Outstanding portfolio, strong Figma skills. User-centered design focus.',
        daysAgo: 7
      },
      {
        name: 'Sophia Lee',
        email: 'sophia.lee@email.com',
        status: 'applied',
        rank: 3,
        connections: 'Former intern',
        askingSalaryMin: 68000,
        askingSalaryMax: 80000,
        notes: 'Familiar with company culture',
        daysAgo: 5
      },
      {
        name: 'James Wilson',
        email: 'james.wilson@email.com',
        status: 'rejected',
        rank: 4,
        connections: 'Connected on LinkedIn',
        askingSalaryMin: 75000,
        askingSalaryMax: 90000,
        notes: 'Overqualified, looking for senior role',
        daysAgo: 9
      }
    ]
  },
  {
    employerEmail: 'employer2@test.com',
    company: 'Creative Designs Ltd.',
    industry: 'Design',
    position: 'Graphic Designer',
    positionLevel: 'entry',
    status: 'open',
    salaryMin: 45000,
    salaryMax: 60000,
    notes: 'Great opportunity for recent grads',
    daysAgo: 7,
    applicants: [
      {
        name: 'Emma Davis',
        email: 'emma.davis@email.com',
        status: 'screening',
        rank: 1,
        connections: 'University career fair',
        askingSalaryMin: 48000,
        askingSalaryMax: 55000,
        notes: 'Fresh perspective, eager to learn',
        daysAgo: 6
      },
      {
        name: 'Ryan Taylor',
        email: 'ryan.taylor@email.com',
        status: 'applied',
        rank: 2,
        connections: 'None',
        askingSalaryMin: 45000,
        askingSalaryMax: 52000,
        notes: 'Strong illustration skills',
        daysAgo: 4
      }
    ]
  }
];

// ========================= Helper Function ========================= //

// used to separate date calculations
function getDateDaysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return Timestamp.fromDate(date);
};

// ========================= Main Seeding Logic ========================= //

async function seedUsers()  {
    console.log('Seeding users...');

    const userIds = {};

    for (const userData of testUsers) {
        try {
            // create auth users
            const userCredentials = await createUserWithEmailAndPassword(
                auth,
                userData.email,
                userData.password
            );

            const userId = userCredentials.user.uid;
            userIds[userData.email] = userId;

            // create firestore user document
            const fullName = `${userData.firstName} ${userData.lastName}`;
            const userDoc = {
                email: userData.email,
                name: fullName,
                firstName: userData.firstName,
                lastName: userData.lastName,
                role: userData.role,
                isActive: true,
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now()
            }

            // add role-specific fields
            if (userData.role === 'jobseeker') {
                userDoc.phone = userData.phone;
                userDoc.location = userData.location;
                userDoc.headline = userData.headline;
                userDoc.bio = userData.bio;
            } else if (userData.role === 'employer') {
                userDoc.companyName = userData.companyName;
                userDoc.position = userData.position;
                userDoc.industry = userData.industry || '';
                userDoc.companySize = userData.companySize || '';
                userDoc.website = userData.website || '';
                userDoc.description = userData.description || '';
            }

            await setDoc(doc(db, 'users', userId), userDoc);

            console.log(`Created User: ${userData.email} (${userData.role}) with UID ${userCredentials.user.uid}`)
        } catch (error) {
            if (error.code === 'auth/email-already-in-use') {
                console.log(`User already exists: ${userData.email}`);
            } else {
                console.error(`Error creating user ${userData.email}:`, error)
            }
        }
    }
    return userIds
}

async function seedApplications(userIds) {
    console.log('\nSeeding Applications...');

    for (const appData of testApplications) {
        try {
            const userId = userIds[appData.userEmail];

            if (!userId) {
                console.log(`User not found for ${appData.userEmail}`);
                continue;
            }

            const dateApplied = getDateDaysAgo(appData.daysAgo);

            const applicationDoc = {
                userId: userId,
                company: appData.company,
                industry: appData.industry,
                position: appData.position,
                positionLevel: appData.positionLevel,
                location: appData.location,
                status: appData.status,
                platformUsed: appData.platformUsed,
                connections: appData.connections,
                salaryMin: appData.salaryMin,
                salaryMax: appData.salaryMax,
                notes: appData.notes,
                latestWord: appData.latestWord,
                dateApplied: dateApplied,
                createdAt: dateApplied,
                updatedAt: Timestamp.now()
            };

            // add interviewDate if present
            if (appData.interviewDate) {
                applicationDoc.interviewDate = appData.interviewDate;
            }

            await setDoc(doc(collection(db, 'applications')), applicationDoc);

            console.log(`Created application: ${appData.company} - ${appData.position} (${appData.userEmail})`);
      
        } catch (error) {
            console.error(`Error creating application:`, error.message);
        }
    }
}

async function seedPositionsAndApplicants(userIds) {
    console.log('\nSeeding Positions and Applicants...');

    for (const posData of testPositions) {
        try {
            const userId = userIds[posData.employerEmail];

            if (!userId) {
                console.log(`Employer not found for ${posData.employerEmail}`);
                continue;
            }

            const datePosted = getDateDaysAgo(posData.daysAgo);

            // create position document
            const positionDoc = {
                userId: userId,
                company: posData.company,
                industry: posData.industry,
                position: posData.position,
                positionLevel: posData.positionLevel,
                status: posData.status,
                salaryMin: posData.salaryMin,
                salaryMax: posData.salaryMax,
                notes: posData.notes,
                datePosted: datePosted,
                createdAt: datePosted,
                updatedAt: Timestamp.now()
            };

            const positionRef = await addDoc(collection(db, 'positions'), positionDoc);
            const positionId = positionRef.id;

            console.log(`Created position: ${posData.company} - ${posData.position} (${posData.employerEmail})`);

            // seed applicants for this position
            if (posData.applicants && posData.applicants.length > 0) {
                for (const applicantData of posData.applicants) {
                    try {
                        const applicantDateApplied = getDateDaysAgo(applicantData.daysAgo);

                        const applicantDoc = {
                            userId: userId,
                            posId: positionId,
                            name: applicantData.name,
                            email: applicantData.email || '',
                            status: applicantData.status,
                            rank: applicantData.rank,
                            connections: applicantData.connections,
                            askingSalaryMin: applicantData.askingSalaryMin,
                            askingSalaryMax: applicantData.askingSalaryMax,
                            notes: applicantData.notes,
                            dateApplied: applicantDateApplied,
                            createdAt: applicantDateApplied,
                            updatedAt: Timestamp.now()
                        };

                        // add interviewDate if present
                        if (applicantData.interviewDate) {
                            applicantDoc.interviewDate = applicantData.interviewDate;
                        }

                        // create applicant as subcollection
                        await addDoc(
                            collection(db, 'positions', positionId, 'applicants'),
                            applicantDoc
                        );

                        console.log(`  ↳ Created applicant: ${applicantData.name} (rank ${applicantData.rank})`);

                    } catch (error) {
                        console.error(`  Error creating applicant ${applicantData.name}:`, error.message);
                    }
                }
            }

        } catch (error) {
            console.error(`Error creating position:`, error.message);
        }
    }
}

// ===================================== Main Execution ========================================== //

async function seedDatabase() {
    console.log('Starting DreamTrack database seeding...\n');
    console.log('Configuration:');
    console.log(`   Project ID: ${firebaseConfig.projectId}`);
    console.log(`   Auth Domain: ${firebaseConfig.authDomain}\n`);

    // seed users first
    try {
        // seed users first
        const userIds = await seedUsers();
        
        // small delay to ensure users are created
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // seed applications
        await seedApplications(userIds);
        
        // seed positions and applicants
        await seedPositionsAndApplicants(userIds);
        
        console.log('\nDatabase seeding completed successfully');
        console.log('\nSummary:');
        console.log(`   Users created: ${testUsers.length}`);
        console.log(`   Applications created: ${testApplications.length}`);
        console.log(`   Positions created: ${testPositions.length}`);
        
        // count total applicants
        const totalApplicants = testPositions.reduce((sum, pos) => sum + (pos.applicants?.length || 0), 0);
        console.log(`   Applicants created: ${totalApplicants}`);
        
    } catch (error) {
        console.error('\nError during seeding:', error);
        process.exit(1);
    }
    
    process.exit(0);

}

// run seeding
seedDatabase();

