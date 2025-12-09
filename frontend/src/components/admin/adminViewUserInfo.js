/**
 * Admin View User Information Component
 * - Displays user information and allows editing of the users role. 
 * @module adminViewUserInfo
 * @author Rainbow Peng
 * @version 1.0.0
 */

import { doc, getDoc, updateDoc } from "firebase/firestore";
import { updateProfile, updatePassword, reauthenticateWithCredential } from "firebase/auth";
import { handlePasswordChange, handleJobseekerProfileUpdate } from "../../services/profileServices.js"
import { auth, db } from "../../firebase-config.js";

export function createUserInformation(user) {
  return `
    <div class="min-h-screen bg-gray-100">
      <!-- header -->
      <!-- Header -->
      <header class="bg-white shadow relative">
        <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 class="text-2xl font-bold gap-2 flex items-center">
            <img src="../../src/images/logo.png" class="h-10 md:h-12 md:mr-2">
            <span class="md:inline">DreamTrack Admin</span>
          </h1>

          <!-- desktop navigation -->
          <div class="hidden sm:flex items-center gap-4 md:gap-4">
            <button id="admin-users-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Active Users</button>
            <button id="admin-site-controls-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Site Controls</button>
            <button id="admin-user-stats-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">User Statistics</button>
            <button id="admin-profile-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Profile</button>
            <button id="admin-logout-btn" class="focus:outline-none text-white bg-red-700 hover:bg-red-800 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-red-600 dark:hover:bg-red-700">Logout</button>
          </div>

          <!-- mobile hamburger button -->
          <button id="mobile-menu-btn" class="sm:hidden p-2 text-gray-600 hover:text-gray-800 focus:outline-none">
            <svg id="hamburger-icon" class="w-6 h-6 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>

        <!-- mobile menu -->
        <div id="mobile-menu" class="sm:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-50 border-t border-gray-200 overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0">
          <div class="flex flex-col py-2">
            <button id="mobile-users-btn" class="text-left px-4 py-3 font-medium transition-colors">Active Users</button>
            <button id="mobile-site-controls-btn" class="text-left px-4 py-3 font-medium transition-colors">Site Controls</button>
            <button id="mobile-user-stats-btn" class="text-left px-4 py-3 font-medium transition-colors">User Statistics</button>
            <button id="mobile-profile-btn" class="text-left px-4 py-3 font-medium transition-colors">Profile</button>
            <button id="mobile-logout-btn" class="text-left px-4 py-3 font-medium border-t border-gray-200 transition-colors">Logout</button>
          </div>
        </div>
      </header>

      <!-- main content -->
      <main class="max-w-4xl mx-auto px-4 py-8">
        <!-- profile header -->
        <div class="bg-white rounded-lg shadow mb-6 p-6">
          <div class="flex items-center gap-4">
            <div class="w-20 h-20 bg-[--primary-color] rounded-full flex items-center justify-center text-white text-3xl font-bold">
              ${user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-800">${user.name || ''}</h2>
              <p class="text-gray-600">${user.email || ''}</p>
              <span class="inline-block mt-1 px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                ${user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Unknown'} <!-- display unknown if user has no role (shouldn't happen) -->
              </span>
            </div>
          </div>
        </div>

        <!-- profile details -->
        <div class="bg-white rounded-lg shadow mb-6 p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700">First Name</label>
            <input type="text" id="profile-first-name" disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Last Name</label>
            <input type="text" id="profile-last-name" disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" id="profile-email" disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="text" id="profile-phone" disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Location</label>
            <input type="text" id="profile-location" disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Professional Headline</label>
            <input type="text" id="profile-headline" disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Bio</label>
            <textarea id="profile-bio" rows="4" disabled
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed"
            ></textarea>
          </div>

          <!-- education -->
          <div>
            <h3 class="text-lg font-semibold text-gray-800 mb-2">Education</h3>
            <div id="education-list" class="space-y-2">
              <!-- education cards will be added dynamically -->
            </div>
          </div>

          <!-- work experience -->
          <div>
            <h3 class="text-lg font-semibold text-gray-800 mb-2">Work Experience</h3>
            <div id="experience-list" class="space-y-2">
              <!-- experience cards will be added dynamically -->
            </div>
          </div>
        </div>
      </main>
    </div>
  `;
}

export async function initUserInformation(
  user,
  {
    onNavigateSiteControls = () => {},
    onNavigateUserStats = () => {},
    onNavigateProfile = () => {},
    onNavigateUsers = () => {},
    onLogout = () => {},
  } = {}
){
    // store userId globally for use in nested functions
    window.currentUserId = user.id; // changing to id because user object is from firestore documents (so it uses id), not firebase auth (which uses uid)
    // that is, it's not the user who's logged in currently. Instead, we are fetching all the users from the database. Thus, the user object is slightly different 

    // navigation
    document
      .getElementById('admin-site-controls-btn')
      ?.addEventListener('click', onNavigateSiteControls);

    document
      .getElementById('admin-user-stats-btn')
      ?.addEventListener('click', onNavigateUserStats);

    document
      .getElementById('admin-profile-btn')
      ?.addEventListener('click', onNavigateProfile);

    document
      .getElementById('admin-logout-btn')
      ?.addEventListener('click', onLogout);

    document
      .getElementById('admin-users-btn')
      ?.addEventListener('click', onNavigateUsers);

    // load user data
    await loadUserData(user.id);

    // mobile menu
    setupMobileMenu(onLogout, onNavigateSiteControls, onNavigateUserStats, onNavigateProfile, onNavigateUsers);
}

async function loadUserData(userId) {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    
    if (userDoc.exists()) {
      const userData = userDoc.data();
      const [firstName, lastName] = (userData.name || '').split(' ', 2);
      
      // populate form fields
      document.getElementById('profile-first-name').value = firstName || '';
      document.getElementById('profile-last-name').value = lastName || '';
      document.getElementById('profile-email').value = userData.email || '';
      document.getElementById('profile-phone').value = userData.phone || '';
      document.getElementById('profile-location').value = userData.location || '';
      document.getElementById('profile-headline').value = userData.headline || '';
      document.getElementById('profile-bio').value = userData.bio || '';

      // load education entries
      const educationList = document.getElementById('education-list');
      educationList.innerHTML = '';
      if (userData.education && userData.education.length > 0) {
        userData.education.forEach(edu => {
          displayEducationCard(edu);
        });
      } 
      else {
        educationList.innerHTML = '<p class="text-gray-500 text-sm italic">No education added yet.</p>';
      }

      // load experience entries
      const experienceList = document.getElementById('experience-list');
      experienceList.innerHTML = '';
      if (userData.experience && userData.experience.length > 0) {
        userData.experience.forEach(exp => {
          displayExperienceCard(exp);
        });
      } else {
        experienceList.innerHTML = '<p class="text-gray-500 text-sm italic">No work experience added yet.</p>';
      }
    }
  } catch (error) {
    console.error('Error loading user data:', error);
    // showMessage('profile-message', 'Error loading profile data', 'error'); // add functionality later (decide if we need it)
  }
}

// display education as a read-only card
function displayEducationCard(data) {
    const educationList = document.getElementById('education-list');
    const entryId = Date.now();
    
    const entryHTML = `
        <div class="education-card border border-gray-300 rounded-lg p-4 bg-white" data-entry-id="${entryId}" data-education='${JSON.stringify(data).replace(/'/g, "&apos;")}'>
            <div class="flex justify-between items-start mb-2">
                <div class="flex-1">
                    <h4 class="font-semibold text-gray-800">${data.institution || 'Unknown Institution'}</h4>
                    <p class="text-sm text-gray-600">${data.level || ''} ${data.major ? 'in ' + data.major : ''}</p>
                    ${data.minor ? `<p class="text-sm text-gray-500">Minor: ${data.minor}</p>` : ''}
                    <p class="text-xs text-gray-500 mt-1">${data.type || ''} ${data.gradDate ? '• Graduated: ' + formatDate(data.gradDate) : ''}</p>
                </div>
            </div>
        </div>
    `;
    educationList.insertAdjacentHTML('beforeend', entryHTML);
}

// display experience as a read-only card
function displayExperienceCard(data) {
    const experienceList = document.getElementById('experience-list');
    const entryId = Date.now();
    
    const entryHTML = `
        <div class="experience-card border border-gray-300 rounded-lg p-4 bg-white" data-entry-id="${entryId}" data-experience='${JSON.stringify(data).replace(/'/g, "&apos;")}'>
            <div class="flex justify-between items-start mb-2">
                <div class="flex-1">
                    <h4 class="font-semibold text-gray-800">${data.position || 'Position'}</h4>
                    <p class="text-sm text-gray-600">${data.company || 'Company'}</p>
                    <p class="text-xs text-gray-500 mt-1">${data.startDate ? formatDate(data.startDate) : 'Start'} - ${data.endDate ? formatDate(data.endDate) : 'Present'}</p>
                    ${data.description ? `<p class="text-sm text-gray-700 mt-2">${data.description}</p>` : ''}
                </div>
            </div>
        </div>
    `;
    
    experienceList.insertAdjacentHTML('beforeend', entryHTML);
}

// helper function to format date
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString + '-01'); // add day for valid date
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

// deciding if we will add view password feature, leaving for later use if needed 
function setupTabs() {
  const profileTab = document.getElementById('tab-profile');
  const securityTab = document.getElementById('tab-security');
  const profileContent = document.getElementById('profile-content');
  const securityContent = document.getElementById('security-content');

  profileTab.addEventListener('click', () => {
    // show profile content
    profileContent.classList.remove('hidden');
    securityContent.classList.add('hidden');
    
    // update tab styling
    profileTab.classList.add('border-[--primary-color]', 'text-[--primary-color]');
    profileTab.classList.remove('border-transparent', 'text-gray-500');
    securityTab.classList.remove('border-[--primary-color]', 'text-[--primary-color]');
    securityTab.classList.add('border-transparent', 'text-gray-500');
  });

  securityTab.addEventListener('click', () => {
    // show security content
    securityContent.classList.remove('hidden');
    profileContent.classList.add('hidden');
    
    // update tab styling
    securityTab.classList.add('border-[--primary-color]', 'text-[--primary-color]');
    securityTab.classList.remove('border-transparent', 'text-gray-500');
    profileTab.classList.remove('border-[--primary-color]', 'text-[--primary-color]');
    profileTab.classList.add('border-transparent', 'text-gray-500');
  });
}

function setupMobileMenu(onLogout, onNavigateSiteControls, onNavigateUserStats, onNavigateProfile, onNavigateUsers) {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  
  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== '0px';
    
    if (isOpen) {
      mobileMenu.style.maxHeight = '0px';
      mobileMenu.style.opacity = '0';
      hamburgerIcon.style.transform = 'rotate(0deg)';
    } else {
      mobileMenu.style.color = 'white';
      mobileMenu.style.backgroundColor = 'var(--primary-color)';
      mobileMenu.style.maxHeight = '300px';
      mobileMenu.style.opacity = '1';
      hamburgerIcon.style.transform = 'rotate(90deg)';
    }
  });

  // close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (mobileMenuBtn && mobileMenu && !mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.style.maxHeight = '0px';
      mobileMenu.style.opacity = '0';
      hamburgerIcon.style.transform = 'rotate(0deg)';
    }
  });
  
  const closeMobileMenu = () => {
    if (mobileMenu && hamburgerIcon) {
      mobileMenu.style.maxHeight = '0px';
      mobileMenu.style.opacity = '0';
      hamburgerIcon.style.transform = 'rotate(0deg)';
    }
  };
  
  // mobile menu buttons
  document.getElementById('mobile-users-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateUsers();
  });

  document.getElementById('mobile-site-controls-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateSiteControls();
  });
  
  document.getElementById('mobile-user-stats-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateUserStats();
  });
  
  document.getElementById('mobile-profile-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateProfile();
  });
  
  document.getElementById('mobile-logout-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onLogout();
  });
}