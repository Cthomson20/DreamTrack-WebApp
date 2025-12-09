/**
 * Job Seeker Profile Component
 * - Displays and allows editing of user profile information
 * - Allows password changes
 * - Responsive design
 * @module jobSeekerProfile
 * @author Christopher Thomson, Rainbow Peng
 * @version 1.0.0
 */

import { doc, getDoc, updateDoc } from "firebase/firestore";
import { handlePasswordChange, handleJobseekerProfileUpdate } from "../../services/profileServices.js"
import { getUserApplications } from '../../services/applicationServices.js';
import { db } from "../../firebase-config.js";

export function createJobSeekerProfile(user) {
  return `
    <div class="min-h-screen bg-gray-100">
      <!-- header -->
      <header class="bg-white shadow relative">
        <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 class="text-2xl font-bold gap-2 flex items-center">
            <img src="../../src/images/logo.png" class="h-10 md:h-12 md:mr-2">
            <span class="md:inline">DreamTrack</span>
          </h1>
          
          <!-- desktop navigation -->
          <div class="hidden sm:flex items-center gap-4 md:gap-4">
            <button id="home-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Home</button>
            <div class="relative">
              <button id="notifications-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Upcoming Interviews</button>
              <div id="notifications-container">
                <ul id="notifications-list" class="top-9 z-10 hidden absolute right-0 divide-y divide-gray-100 rounded-lg shadow-xl w-80 bg-blue-100">
                  
                </ul>
              </div>
            </div>
            <button id="profile-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Profile</button>
            <button id="logout-btn" class="focus:outline-none text-white bg-red-700 hover:bg-red-800 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-red-600 dark:hover:bg-red-700">Logout</button>
          </div>
          
          <!-- mobile hamburger -->
          <button id="mobile-menu-btn" class="sm:hidden p-2 text-gray-600 hover:text-gray-800 focus:outline-none">
            <svg id="hamburger-icon" class="w-6 h-6 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
        
        <!-- mobile menu -->
        <div id="mobile-menu" class="sm:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-50 border-t border-gray-200 overflow-scroll transition-all duration-300 ease-in-out max-h-0 opacity-0">
          <div class="flex flex-col py-2">
            <button id="mobile-home-btn" class="text-left px-4 py-3 font-medium transition-colors">Home</button>
            <button id="mobile-notifications-btn" class="text-left px-4 py-3 font-medium transition-colors">Upcoming Interviews</button>
            <div id="notifications-container">
              <ul id="mobile-notifications-list" class="hidden divide-y divide-gray-100 w-full bg-blue-300">      
              </ul>
            </div>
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
              <h2 class="text-2xl font-bold">${user.name}</h2>
              <p class="text-[--primary-color]-600">${user.email}</p>
              <span class="inline-block mt-1 px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                Job Seeker
              </span>
            </div>
          </div>
        </div>

        <!-- tabs -->
        <div class="bg-white rounded-lg shadow mb-6">
          <div class="border-b border-gray-200">
            <nav class="flex">
              <button id="tab-profile" class="profile-tab active px-6 py-4 border-b-2 border-[--primary-color] font-medium text-[--primary-color]">
                Profile Information
              </button>
              <button id="tab-security" class="profile-tab px-6 py-4 border-b-2 border-transparent font-medium text-gray-500 hover:text-gray-700">
                Security
              </button>
            </nav>
          </div>

          <!-- tab content -->
          <div id="tab-content" class="p-6">
            <!-- profile tab content (default) -->
            <div id="profile-content">
              <form id="profile-form" class="space-y-6">
                <!-- first and last name -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      First Name *
                    </label>
                    <input 
                      type="text" 
                      id="profile-first-name"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      Last Name *
                    </label>
                    <input 
                      type="text" 
                      id="profile-last-name"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <!-- email (cannot change it) -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    value="${user.email}"
                    disabled
                    class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed"
                  />
                  <p class="text-xs text-gray-500 mt-1">Email cannot be changed</p>
                </div>

                <!-- phone -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input 
                    type="tel" 
                    id="profile-phone"
                    placeholder="403-555-0123"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- location -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <input 
                    type="text" 
                    id="profile-location"
                    placeholder="Calgary, AB"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- headline -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Professional Headline
                  </label>
                  <input 
                    type="text" 
                    id="profile-headline"
                    placeholder="e.g., Recent Accounting Graduate"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- bio -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Bio
                  </label>
                  <textarea 
                    id="profile-bio"
                    rows="4"
                    placeholder="Tell us about yourself..."
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>

                <!-- education section -->
                <div class="border-t pt-6">
                  <div class="flex justify-between items-center mb-4">
                    <h3 class="text-lg font-semibold text-gray-800">Education</h3>
                    <button 
                      type="button"
                      id="add-education-btn"
                      class="bg-[--primary-color] text-white px-4 py-2 rounded-md hover:bg-[--primary-color-hover] text-sm font-medium transition-colors"
                    >
                      + Add Education
                    </button>
                  </div>
                  <div id="education-list" class="space-y-4">
                    <!-- education entries will be added here -->
                  </div>
                </div>

                <!-- job experience section -->
                <div class="border-t pt-6">
                  <div class="flex justify-between items-center mb-4">
                    <h3 class="text-lg font-semibold text-gray-800">Work Experience</h3>
                    <button 
                      type="button"
                      id="add-experience-btn"
                      class="bg-[--primary-color] text-white px-4 py-2 rounded-md hover:bg-[--primary-color-hover] text-sm font-medium transition-colors"
                    >
                      + Add Experience
                    </button>
                  </div>
                  <div id="experience-list" class="space-y-4">
                    <!-- experience entries will be added here -->
                  </div>
                </div>

                <!-- error/success Messages -->
                <div id="profile-message" class="hidden"></div>

                <!-- job experience dropdown buttons -->
                <div class="flex gap-3">
                  <button 
                    type="submit"
                    class="flex-1 bg-[--primary-color] text-white py-2 px-4 rounded-md hover:bg-[--primary-color-hover] font-medium transition-colors"
                  >
                    Save Changes
                  </button>
                  <button 
                    type="button"
                    id="cancel-profile-btn"
                    class="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            <!-- security tab content (hidden by default) -->
            <div id="security-content" class="hidden">
              <h3 class="text-lg font-semibold mb-4">Change Password</h3>
              <form id="password-form" class="space-y-6">
                <!-- current password -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Current Password *
                  </label>
                  <input 
                    type="password" 
                    id="current-password"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- new password -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    New Password *
                  </label>
                  <input 
                    type="password" 
                    id="new-password"
                    required
                    minlength="6"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p class="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
                </div>

                <!-- confirm new password -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Confirm New Password *
                  </label>
                  <input 
                    type="password" 
                    id="confirm-password"
                    required
                    minlength="6"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- error/success messages -->
                <div id="password-message" class="hidden"></div>

                <!-- change password button -->
                <button 
                  type="submit"
                  class="w-full bg-[--primary-color] text-white py-2 px-4 rounded-md hover:bg-[--primary-color-hover] font-medium transition-colors"
                >
                  Change Password
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  `;
}

export async function initJobseekerProfile(user, onLogout, onNavigateHome){
    // store userId globally for use in nested functions
    window.currentUserId = user.uid;
    
    // load user data and update header
    await loadUserData(user.uid, onNavigateHome); // Pass the navigate to dashboard function to load user data so that notifs can use it
    await updateProfileHeader(user.uid);
    
    // tab switching
    setupTabs();

    // profile update submission
    document.getElementById('profile-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await jobseekerProfileUpdate(user.uid);
    });

    // cancel profile edit
    document.getElementById('cancel-profile-btn').addEventListener('click', async (e) => {
        loadUserData(user.uid, onNavigateHome);
    });

    // password form submission
    document.getElementById('password-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await passwordChange();
    });

    // education and experience buttons
    document.getElementById('add-education-btn').addEventListener('click', () => {
        // remove "no education" message if it exists
        const educationList = document.getElementById('education-list');
        const noDataMsg = educationList.querySelector('p.text-gray-500');
        if (noDataMsg) {
            noDataMsg.remove();
        }
        addEducationForm();
    });

    document.getElementById('add-experience-btn').addEventListener('click', () => {
        // remove "no experience" message if it exists
        const experienceList = document.getElementById('experience-list');
        const noDataMsg = experienceList.querySelector('p.text-gray-500');
        if (noDataMsg) {
            noDataMsg.remove();
        }
        addExperienceForm();
    });

    // navigation
    document.getElementById('home-btn').addEventListener('click', onNavigateHome);
    
    // notification button - dropdown panel
    const notificationDropdown = document.getElementById('notifications-list');
    const notificationDropdownButton = document.getElementById('notifications-btn');
    
    notificationDropdownButton.addEventListener('click', (e) => {
      e.stopPropagation();
      
      // toggle dropdown panel visibility
      const isHidden = notificationDropdown.classList.contains('hidden');
      
      if (isHidden) {
        // show dropdown panel
        notificationDropdown.classList.remove('hidden');
        
      } else {
        notificationDropdown.classList.add('hidden');
      }
    });
    
    // close notification dropdown panel when clicking outside
    document.addEventListener('click', (e) => {
      if (!notificationDropdown.contains(e.target) && !notificationDropdownButton.contains(e.target)) {
        notificationDropdown.classList.add('hidden');
      }
    });

    document.getElementById('logout-btn').addEventListener('click', onLogout);

    // mobile menu
    setupMobileMenu(onLogout, onNavigateHome);
}

async function updateProfileHeader(userId) {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    
    if (userDoc.exists()) {
      const userData = userDoc.data();
      const userName = userData.name || 'User';
      
      // update the profile header with actual name from database
      const profileNameElement = document.querySelector('.bg-white.rounded-lg.shadow.mb-6 h2');
      if (profileNameElement) {
        profileNameElement.textContent = userName;
      }
      
      // update the avatar initial
      const avatarElement = document.querySelector('.bg-\\[--primary-color\\].rounded-full');
      if (avatarElement) {
        avatarElement.textContent = userName.charAt(0).toUpperCase();
      }
    }
  } catch (error) {
    console.error('Error updating profile header:', error);
  }
}

async function loadUserData(userId, onNavigateHome) {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    
    if (userDoc.exists()) {
      const userData = userDoc.data();
      const [firstName, lastName] = (userData.name || '').split(' ', 2);
      const notificationContainer = document.getElementById("notifications-list");
      const mobileNotificationContainer = document.getElementById("mobile-notifications-list");

      // populate form fields
      document.getElementById('profile-first-name').value = firstName || '';
      document.getElementById('profile-last-name').value = lastName || '';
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
      } else {
        educationList.innerHTML = '<p class="text-gray-500 text-sm italic">No education added yet. Click "Add Education" to get started.</p>';
      }

      // load experience entries
      const experienceList = document.getElementById('experience-list');
      experienceList.innerHTML = '';
      if (userData.experience && userData.experience.length > 0) {
        userData.experience.forEach(exp => {
          displayExperienceCard(exp);
        });
      } else {
        experienceList.innerHTML = '<p class="text-gray-500 text-sm italic">No work experience added yet. Click "Add Experience" to get started.</p>';
      }

      // load notifications 
      const result = await getUserApplications(userId); // Get all of the users applications first 
      let allApplications = [];
      if (result.success && result.applications.length > 0) {
        allApplications = result.applications;
        getNotifications(result.applications, onNavigateHome); // Pass navigation function to get notifications
      } else {
        notificationContainer.innerHTML = `
          <div>
            <p class="block px-4 py-2">No Upcoming Interviews</p>
          </div>
          `
        mobileNotificationContainer.innerHTML = `
          <div>
            <p class="block px-4 py-2">No Upcoming Interviews</p>
          </div>
        `
      }
    }
  } catch (error) {
    console.error('Error loading user data:', error);
    showMessage('profile-message', 'Error loading profile data', 'error');
  }
}

async function jobseekerProfileUpdate(userId) {
    const firstName = document.getElementById('profile-first-name').value.trim();
    const lastName = document.getElementById('profile-last-name').value.trim();
    const phone = document.getElementById('profile-phone').value.trim();
    const location = document.getElementById('profile-location').value.trim();
    const headline = document.getElementById('profile-headline').value.trim();
    const bio = document.getElementById('profile-bio').value.trim();

    // collect education entries from both cards and unsaved forms
    const educationEntries = [];
    
    // get data from saved cards
    document.querySelectorAll('.education-card').forEach(card => {
        const cardData = card.getAttribute('data-education');
        if (cardData) {
            try {
                const parsed = JSON.parse(cardData);
                educationEntries.push(parsed);
            } catch (error) {
                console.error('Error parsing education data:', error);
            }
        }
    });
    
    // get data from unsaved forms
    document.querySelectorAll('.education-entry').forEach(entry => {
        const institution = entry.querySelector('.edu-institution').value.trim();
        const level = entry.querySelector('.edu-level').value.trim();
        const type = entry.querySelector('.edu-type').value.trim();
        const major = entry.querySelector('.edu-major').value.trim();
        const minor = entry.querySelector('.edu-minor').value.trim();
        const gradDate = entry.querySelector('.edu-gradDate').value.trim();

        // only add if at least institution is filled
        if (institution) {
            educationEntries.push({
                institution,
                level,
                type,
                major,
                minor,
                gradDate
            });
        }
    });

    // collect experience entries from both cards and unsaved forms
    const experienceEntries = [];

    // get data from saved cards
    document.querySelectorAll('.experience-card').forEach(card => {
        const cardData = card.getAttribute('data-experience');
        if (cardData) {
            try {
                const parsed = JSON.parse(cardData);
                experienceEntries.push(parsed);
            } catch (error) {
                console.error('Error parsing experience data:', error);
            }
        }
    });

    // get data from unsaved forms
    document.querySelectorAll('.experience-entry').forEach(entry => {
        const company = entry.querySelector('.exp-company').value.trim();
        const position = entry.querySelector('.exp-position').value.trim();
        const startDate = entry.querySelector('.exp-startDate').value.trim();
        const endDate = entry.querySelector('.exp-endDate').value.trim();
        const description = entry.querySelector('.exp-description').value.trim();

        // only add if at least company is filled
        if (company) {
            experienceEntries.push({
                company,
                position,
                startDate,
                endDate,
                description
            });
        }
    });

    await handleJobseekerProfileUpdate(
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
    );
}

async function passwordChange() {
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    await handlePasswordChange(currentPassword, newPassword, confirmPassword, showMessage);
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
                    <p class="text-xs text-gray-500 mt-1">${data.type || ''} ${data.gradDate ? '• Graduation Date: ' + formatDate(data.gradDate) : ''}</p>
                </div>
                <button type="button" class="remove-education-card text-red-600 hover:text-red-800 text-sm font-medium ml-4">
                    Remove
                </button>
            </div>
        </div>
    `;
    
    educationList.insertAdjacentHTML('beforeend', entryHTML);
    
    // add remove button event listener
    const card = educationList.querySelector(`[data-entry-id="${entryId}"]`);
    card.querySelector('.remove-education-card').addEventListener('click', () => {
        if (confirm('Are you sure you want to remove this education entry?')) {
            card.remove();
            // check if list is empty and show message
            if (educationList.children.length === 0) {
                educationList.innerHTML = '<p class="text-gray-500 text-sm italic">No education added yet. Click "Add Education" to get started.</p>';
            }
        }
    });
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
                <button type="button" class="remove-experience-card text-red-600 hover:text-red-800 text-sm font-medium ml-4">
                    Remove
                </button>
            </div>
        </div>
    `;
    
    experienceList.insertAdjacentHTML('beforeend', entryHTML);
    
    // add remove button event listener
    const card = experienceList.querySelector(`[data-entry-id="${entryId}"]`);
    card.querySelector('.remove-experience-card').addEventListener('click', () => {
        if (confirm('Are you sure you want to remove this work experience entry?')) {
            card.remove();
            // check if list is empty and show message
            if (experienceList.children.length === 0) {
                experienceList.innerHTML = '<p class="text-gray-500 text-sm italic">No work experience added yet. Click "Add Experience" to get started.</p>';
            }
        }
    });
}

// helper function to format date
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString + '-01'); // add day for valid date
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

// add editable education form
function addEducationForm(data = {}) {
    const educationList = document.getElementById('education-list');
    const entryId = Date.now();
    
    const entryHTML = `
        <div class="education-entry border border-gray-300 rounded-lg p-4 bg-gray-50" data-entry-id="${entryId}">
            <div class="flex justify-between items-start mb-4">
                <h4 class="font-medium text-gray-700">Education Entry</h4>
                <button type="button" class="remove-education-btn text-red-600 hover:text-red-800 text-sm font-medium">
                    Remove
                </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Institution *</label>
                    <input 
                        type="text" 
                        class="edu-institution w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., University of Calgary"
                        value="${data.institution || ''}"
                    />
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Level</label>
                    <select class="edu-level w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="">Select level</option>
                        <option value="High School" ${data.level === 'High School' ? 'selected' : ''}>High School</option>
                        <option value="Associate" ${data.level === 'Associate' ? 'selected' : ''}>Associate</option>
                        <option value="Bachelor's" ${data.level === "Bachelor's" ? 'selected' : ''}>Bachelor's</option>
                        <option value="Master's" ${data.level === "Master's" ? 'selected' : ''}>Master's</option>
                        <option value="Doctorate" ${data.level === 'Doctorate' ? 'selected' : ''}>Doctorate</option>
                        <option value="Certificate" ${data.level === 'Certificate' ? 'selected' : ''}>Certificate</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Type</label>
                    <input 
                        type="text" 
                        class="edu-type w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Full-time, Part-time"
                        value="${data.type || ''}"
                    />
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Major</label>
                    <input 
                        type="text" 
                        class="edu-major w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Computer Science"
                        value="${data.major || ''}"
                    />
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Minor (Optional)</label>
                    <input 
                        type="text" 
                        class="edu-minor w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Mathematics"
                        value="${data.minor || ''}"
                    />
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Graduation Date</label>
                    <input 
                        type="month" 
                        class="edu-gradDate w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value="${data.gradDate || ''}"
                    />
                </div>
            </div>
            
            <div class="flex gap-3 mt-4">
                <button type="button" class="save-education-btn flex-1 bg-[--primary-color] text-white py-2 px-4 rounded-md hover:bg-[--primary-color-hover] font-medium transition-colors">
                    Save
                </button>
                <button type="button" class="cancel-education-btn flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 font-medium transition-colors">
                    Cancel
                </button>
            </div>
        </div>
    `;
    
    educationList.insertAdjacentHTML('beforeend', entryHTML);
    
    const entry = educationList.querySelector(`[data-entry-id="${entryId}"]`);
    
    // save button - convert to display card (DB save happens on form submit)
    entry.querySelector('.save-education-btn').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const educationData = {
            institution: entry.querySelector('.edu-institution').value.trim(),
            level: entry.querySelector('.edu-level').value.trim(),
            type: entry.querySelector('.edu-type').value.trim(),
            major: entry.querySelector('.edu-major').value.trim(),
            minor: entry.querySelector('.edu-minor').value.trim(),
            gradDate: entry.querySelector('.edu-gradDate').value.trim()
        };
        
        if (!educationData.institution) {
            alert('Please enter an institution name');
            return;
        }
        
        entry.remove();
        displayEducationCard(educationData);
    });
    
    // cancel button
    entry.querySelector('.cancel-education-btn').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        entry.remove();
        // check if list is empty and show message
        if (educationList.children.length === 0) {
            educationList.innerHTML = '<p class="text-gray-500 text-sm italic">No education added yet. Click "Add Education" to get started.</p>';
        }
    });

    // remove education button
    entry.querySelector('.remove-education-btn').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        entry.remove();
        // check if list is empty and show message
        if (educationList.children.length === 0) {
            educationList.innerHTML = '<p class="text-gray-500 text-sm italic">No education added yet. Click "Add Education" to get started.</p>';
        }
    });
}

function addExperienceForm(data = {}) {
    const experienceList = document.getElementById('experience-list');
    const entryId = Date.now();
    
    const entryHTML = `
        <div class="experience-entry border border-gray-300 rounded-lg p-4 bg-gray-50" data-entry-id="${entryId}">
            <div class="flex justify-between items-start mb-4">
                <h4 class="font-medium text-gray-700">Work Experience Entry</h4>
                <button type="button" class="remove-experience-btn text-red-600 hover:text-red-800 text-sm font-medium">
                    Remove
                </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                    <input 
                        type="text" 
                        class="exp-company w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Tech Corp"
                        value="${data.company || ''}"
                    />
                </div>
                
                <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Position</label>
                    <input 
                        type="text" 
                        class="exp-position w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="e.g., Software Developer"
                        value="${data.position || ''}"
                    />
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input 
                        type="month" 
                        class="exp-startDate w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value="${data.startDate || ''}"
                    />
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input 
                        type="month" 
                        class="exp-endDate w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value="${data.endDate || ''}"
                        placeholder="Leave empty if current"
                    />
                </div>
                
                <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea 
                        class="exp-description w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows="3"
                        placeholder="Describe your responsibilities and achievements..."
                    >${data.description || ''}</textarea>
                </div>
            </div>
            
            <div class="flex gap-3 mt-4">
                <button type="button" class="save-experience-btn flex-1 bg-[--primary-color] text-white py-2 px-4 rounded-md hover:bg-[--primary-color-hover] font-medium transition-colors">
                    Save
                </button>
                <button type="button" class="cancel-experience-btn flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 font-medium transition-colors">
                    Cancel
                </button>
            </div>
        </div>
    `;
    
    experienceList.insertAdjacentHTML('beforeend', entryHTML);
    
    const entry = experienceList.querySelector(`[data-entry-id="${entryId}"]`);
    
    // save button - convert to display card (DB save happens on form submit)
    entry.querySelector('.save-experience-btn').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const experienceData = {
            company: entry.querySelector('.exp-company').value.trim(),
            position: entry.querySelector('.exp-position').value.trim(),
            startDate: entry.querySelector('.exp-startDate').value.trim(),
            endDate: entry.querySelector('.exp-endDate').value.trim(),
            description: entry.querySelector('.exp-description').value.trim()
        };
        
        if (!experienceData.company) {
            alert('Please enter a company name');
            return;
        }
        
        entry.remove();
        displayExperienceCard(experienceData);
    });
    
    // cancel button
    entry.querySelector('.cancel-experience-btn').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        entry.remove();
        // check if list is empty and show message
        if (experienceList.children.length === 0) {
            experienceList.innerHTML = '<p class="text-gray-500 text-sm italic">No work experience added yet. Click "Add Experience" to get started.</p>';
        }
    });
    
    // remove button
    entry.querySelector('.remove-experience-btn').addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        entry.remove();
        // check if list is empty and show message
        if (experienceList.children.length === 0) {
            experienceList.innerHTML = '<p class="text-gray-500 text-sm italic">No work experience added yet. Click "Add Experience" to get started.</p>';
        }
    });
}

function showMessage(elementId, message, type) {
  const messageDiv = document.getElementById(elementId);
  messageDiv.className = `p-3 rounded-md ${
    type === 'success' 
      ? 'bg-green-50 text-green-800 border border-green-200' 
      : 'bg-red-50 text-red-800 border border-red-200'
  }`;
  messageDiv.textContent = message;
  messageDiv.classList.remove('hidden');
  
  // auto-hide after 3 seconds
  setTimeout(() => {
    messageDiv.classList.add('hidden');
  }, 3000);
}

function createNotificationCard(app, format) {
  return `
  <a href=#card-header-${app.id}>
    <div id=${format}notification-${app.id} class="hidden px-4 py-2 hover:bg-sky-300">
      <h3 id=ntf-${app.id}-compName class="text-lg font-bold truncate">${app.company}</h3>
      <p id=ntf-${app.id}-position class="text-sm truncate">${app.position}</p>
      <p id=ntf-${app.id}-interviewDate class="text-right text-sm truncate">${new Date(app.interviewDate+"T00:00:00").toLocaleDateString("en-CA", {weekday: "long", month: "long",day: "numeric"})}</p>
    </div>
  </a>
  `
}

function attachNotificationListeners(appId, format, onNavigateHome) {
  // expand/collapse card
  const notificationCard = document.getElementById(`${format}notification-${appId}`);
  
  notificationCard.addEventListener("click", (e) => {
    try {
      sessionStorage.setItem('openApp', appId); // Store the application that should be opened by the dashboard
    } catch (err) {
      console.warn('Could not set openApp in sessionStorage', err);
    }
    onNavigateHome(); // This is actually showDashboard(user) from the main app. Thus, this takes us back to the dashboard when a notif is clicked. 
  });
}

function getNotifications(applications, onNavigateHome) {
  const notificationContainer = document.getElementById("notifications-list");
  const mobileNotificationContainer = document.getElementById("mobile-notifications-list");
  var filtered = applications.filter(app => app.status === "interview");
  filtered = filtered.filter(app => app.interviewDate !== undefined && app.interviewDate !== null && app.interviewDate !== "");
  var sorted = filtered.sort((a,b) => new Date(a.interviewDate) - new Date(b.interviewDate));

  if (sorted.length == 0) {
    notificationContainer.innerHTML = `
      <div>
        <p class="block px-4 py-2">No Upcoming Interviews</p>
      </div>
      `
    mobileNotificationContainer.innerHTML = `
      <div>
        <p class="block px-4 py-2">No Upcoming Interviews</p>
      </div>
    `
  } else {
    displayNotifications(sorted, onNavigateHome);
  }
}

function displayNotifications(applications, onNavigateHome) {
  //get desktop and mobile notifications lists
  const container = document.getElementById("notifications-list");
  const mobileContainer = document.getElementById("mobile-notifications-list")

  //create notification cards for mobile and desktop
  container.innerHTML = applications.map(app => createNotificationCard(app, "desktop")).join('');
  mobileContainer.innerHTML = applications.map(app => createNotificationCard(app, "mobile")).join('');

  //attach listeners to clicks on notifications
  applications.forEach(app => {
    attachNotificationListeners(app.id, "desktop", onNavigateHome);
    attachNotificationListeners(app.id, "mobile", onNavigateHome);
  });

  //only show first three notifications for desktop and mobile
  const allNotificationsHTML = document.querySelectorAll('[id^="desktopnotification-"]');
  Array.from(allNotificationsHTML).slice(0, 3).forEach(notification => {
    notification.classList.remove('hidden');
  });

  //mobile
  const allMobileNotificationsHTML = document.querySelectorAll('[id^="mobilenotification-"]');
  Array.from(allMobileNotificationsHTML).slice(0, 3).forEach(notification => {
    notification.classList.remove('hidden');
  });

  //show more notifications button to show full list of notifications for desktop and mobile
  container.insertAdjacentHTML('beforeend', '<li id="show-notifications" class="text-center block px-4 py-2 hover:bg-sky-300">Show All Upcoming Interviews</li>');
  const showNotificationbtn = document.getElementById('show-notifications');
  mobileContainer.insertAdjacentHTML('beforeend', '<div id="mobile-show-notifications" class="text-center block px-4 py-2 hover:bg-blue-500">Show all Upcoming Interviews</div>');
  const mobileShowNotificationbtn = document.getElementById('mobile-show-notifications');

  var showHideNotificationStatus = "show";
  showNotificationbtn.addEventListener('click', () => showHideNotificationStatus = showHideNotification(showHideNotificationStatus));
  mobileShowNotificationbtn.addEventListener('click', () => showHideNotificationStatus = showHideNotification(showHideNotificationStatus));

  function showHideNotification(showHideStatus) {
    if (showHideStatus == "show") {
      allNotificationsHTML.forEach(notification => {
        notification.classList.remove('hidden');
      });

      //hide mobile notifications premptively for changing screensizes
      allMobileNotificationsHTML.forEach(notification => {
        notification.classList.remove('hidden');
      });

      showHideStatus = "hide";
      showNotificationbtn.innerHTML = "Hide Upcoming Interviews";
      mobileShowNotificationbtn.innerHTML = "Hide Upcoming Interviews"
      return showHideStatus;

    } else {
      Array.from(allNotificationsHTML).slice(3).forEach(notification => {
        notification.classList.add('hidden');
      });
      
      //show mobile notifications premptively for changing screensizes
      Array.from(allMobileNotificationsHTML).slice(3).forEach(notification => {
        notification.classList.add('hidden');
      });

      showHideStatus = "show";
      showNotificationbtn.innerHTML = "Show All Upcoming Interviews";
      mobileShowNotificationbtn.innerHTML = "Show All Upcoming Interviews";

      return showHideStatus;
    };
  }
}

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

function setupMobileMenu(onLogout, onNavigateHome) {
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
  
  document.addEventListener('click', (e) => {
    if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.style.maxHeight = '0px';
      mobileMenu.style.opacity = '0';
      hamburgerIcon.style.transform = 'rotate(0deg)';
    }
  });
  
  const closeMobileMenu = () => {
    mobileMenu.style.maxHeight = '0px';
    mobileMenu.style.opacity = '0';
    hamburgerIcon.style.transform = 'rotate(0deg)';
  };
  
  document.getElementById('mobile-home-btn').addEventListener('click', () => {
    closeMobileMenu();
    onNavigateHome();
  });
  
  document.getElementById('mobile-logout-btn').addEventListener('click', () => {
    closeMobileMenu();
    onLogout();
  });
  
  document.getElementById('mobile-notifications-btn').addEventListener('click', () => {
    // toggle dropdown panel visibility
    const mobileNotificationDropdown = document.getElementById('mobile-notifications-list');
    const isHidden = mobileNotificationDropdown.classList.contains('hidden');
    
    if (isHidden) {
      // show dropdown panel
      mobileNotificationDropdown.classList.remove('hidden');
      
    } else {
      mobileNotificationDropdown.classList.add('hidden');
    }
  });
}