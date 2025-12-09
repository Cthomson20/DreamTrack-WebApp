/**
 * Employer Profile Component
 * - Displays and allows editing of user profile information
 * - Allows password changes
 * - Responsive design
 * - built from job-seeker profile component as template
 * @module employerProfile
 * @author Bentley Chai, Rainbow Peng
 * @version 1.0.0
 */

import { doc, getDoc, updateDoc } from "firebase/firestore";
import { updateProfile, updatePassword, reauthenticateWithCredential } from "firebase/auth";
import { handlePasswordChange, handleEmployerProfileUpdate } from "../../services/profileServices.js"
import { getUserPositions, getPositionApplicants } from '../../services/positionApplicantServices.js';
import { auth, db } from "../../firebase-config.js";

export function createEmployerProfile(user) {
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
              ${user.companyName ? user.companyName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h2 class="text-2xl font-bold">${user.companyName}</h2>
              <p class="text-gray-600">${user.email}</p>
              <span class="inline-block mt-1 px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                Employer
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

                <!-- company name -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Company Name *
                  </label>
                  <input 
                    type="text" 
                    id="profile-company-name"
                    required
                    placeholder="e.g., Tech Solutions Inc."
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- position -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Your Position *
                  </label>
                  <input 
                    type="text" 
                    id="profile-position"
                    required
                    placeholder="e.g., Hiring Manager, Recruiter"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- industry -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Industry
                  </label>
                  <input 
                    type="text" 
                    id="profile-industry"
                    placeholder="e.g., ${user.industry || '...Technology, Finance, Healthcare'}"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- company size -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Company Size
                  </label>
                  <select 
                    id="profile-company-size"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">${user.companySize || 'Select company size'}</option>
                    <option value="1-10">1-10 employees</option>
                    <option value="11-50">11-50 employees</option>
                    <option value="51-200">51-200 employees</option>
                    <option value="201-500">201-500 employees</option>
                    <option value="501-1000">501-1000 employees</option>
                    <option value="1000+">1000+ employees</option>
                  </select>
                </div>

                <!-- website -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Company Website
                  </label>
                  <input 
                    type="url" 
                    id="profile-website"
                    placeholder="${user.website || 'https://www.example.com'}"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <!-- company description -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Company Description
                  </label>
                  <textarea 
                    id="profile-description"
                    rows="4"
                    placeholder="Describe your company, mission, and culture..."
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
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

export async function initEmployerProfile(user, onLogout, onNavigateHome, onNavigatePositionApplicants){
    // store userId globally for use in nested functions
    window.currentUserId = user.uid;
    
    // load user data
    await loadUserData(user.uid, onNavigatePositionApplicants, onNavigateHome);
    
    // tab switching
    setupTabs();

    // profile update submission
    document.getElementById('profile-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await employerProfileUpdate(user.uid);
    });

    // cancel profile edit
    document.getElementById('cancel-profile-btn').addEventListener('click', async (e) => {
        loadUserData(user.uid);
    });

    // password form submission
    document.getElementById('password-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        await passwordChange();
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

    // Logout button 
    document.getElementById('logout-btn').addEventListener('click', onLogout);

    // mobile menu
    setupMobileMenu(onLogout, onNavigateHome);
}

async function loadUserData(userId, onNavigatePositionApplicants, onNavigateHome) {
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
      document.getElementById('profile-company-name').value = userData.companyName || '';
      document.getElementById('profile-position').value = userData.position || '';
      document.getElementById('profile-industry').value = userData.industry || '';
      document.getElementById('profile-company-size').value = userData.companySize || '';
      document.getElementById('profile-website').value = userData.website || '';
      document.getElementById('profile-description').value = userData.description || '';

      // Load notifications 
      const result = await getUserPositions(userId);
      const allApplicants = [];

      if (result.success && result.positions.length > 0) {
        // Get applicants for each position
        for (const pos of result.positions) {
          try {
            const applicantsResult = await getPositionApplicants(userId, pos.id); // Get the applicants for this position
            if (applicantsResult.success && Array.isArray(applicantsResult.applicants)) {
              applicantsResult.applicants.forEach(a => {
                // Add position ID to each applicant
                a.posId = pos.id;
                allApplicants.push(a); // Store all applicants 
              });
            }
          } catch (err) {
            console.warn('Failed to load applicants for pos', pos.id, err);
          }
        }
        getNotifications(result.positions, allApplicants, onNavigatePositionApplicants, onNavigateHome);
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

async function employerProfileUpdate(userId) {
    const firstName = document.getElementById('profile-first-name').value.trim();
    const lastName = document.getElementById('profile-last-name').value.trim();
    const companyName = document.getElementById('profile-company-name').value.trim();
    const position = document.getElementById('profile-position').value.trim();
    const description = document.getElementById('profile-description').value.trim();
    const companySize = document.getElementById('profile-company-size').value.trim();
    const industry = document.getElementById('profile-industry').value.trim();
    const website = document.getElementById('profile-website').value.trim();

    await handleEmployerProfileUpdate(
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
    );
}

async function passwordChange() {
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    await handlePasswordChange(currentPassword, newPassword, confirmPassword, showMessage);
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

// Notifications
function getNotifications(positions, applications, onNavigatePositionApplicants, onNavigateHome) {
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
    displayNotifications(positions, sorted, onNavigatePositionApplicants, onNavigateHome);
  }
}

function displayNotifications(positions, applications, onNavigatePositionApplicants, onNavigateHome) {
  //get desktop and mobile notifications lists
  const container = document.getElementById("notifications-list");
  const mobileContainer = document.getElementById("mobile-notifications-list")

  //create notification cards for mobile and desktop
  container.innerHTML = applications.map(app => createNotificationCard(positions.find(pos => pos.id == app.posId), app, "desktop")).join('');
  mobileContainer.innerHTML = applications.map(app => createNotificationCard(positions.find(pos => pos.id == app.posId), app, "mobile")).join('');

  //attach listeners to clicks on notifications
    applications.forEach(app => {
      attachNotificationListeners(positions.find(pos => pos.id == app.posId), app.id, "desktop", onNavigatePositionApplicants, onNavigateHome);
      attachNotificationListeners(positions.find(pos => pos.id == app.posId), app.id, "mobile", onNavigatePositionApplicants, onNavigateHome);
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

function createNotificationCard(pos, app, format) {
  return `
  <div id=${format}notification-${app.id} class="hidden px-4 py-2">
    <h3 id=ntf-${app.id}-aplName class="text-lg font-bold truncate">${pos.position} - ${app.name}</h3>
    <p id=ntf-${app.id}-position class="text-lg truncate">Rank: ${app.rank}</p>
    <p id=ntf-${app.id}-interviewDate class="text-right text-sm truncate">${new Date(app.interviewDate+"T00:00:00").toLocaleDateString("en-CA", {weekday: "long", month: "long",day: "numeric"})}</p>
    <div class="flex justify-center w-full divide-blue-800 pt-2">
      <a href=#card-header-${pos.id} class="w-full">
        <div id=${pos.id}-${app.id}-btn-${format}notification class="p-1 w-full text-base truncate text-center rounded-l-md bg-sky-200 hover:bg-sky-300">Go To Position</div>
      </a>
      <a href=#card-header-${app.id} class="w-full">
        <div id=${app.id}-btn-${format}notification class="p-1 w-full text-base truncate text-center rounded-r-md bg-sky-200 hover:bg-sky-300">Go To Applicant</div>
      </a>
    </div>
  </div>
  `
}

function attachNotificationListeners(pos, appId, format, onNavigatePositionApplicants, onNavigateHome) {
  const notificationCardPosBtn = document.getElementById(`${pos.id}-${appId}-btn-${format}notification`);
  const notificationCardAplBtn = document.getElementById(`${appId}-btn-${format}notification`);

  notificationCardPosBtn.addEventListener('click', () => {
    try {
      sessionStorage.setItem('openPos', pos.id); // Store the position that should be opened by the dashboard
    } catch (err) {
      console.warn('Could not set openPos in sessionStorage', err);
    }
    onNavigateHome(); // This is actually showDashboard(user) from the main app. Thus, this takes us back to the dashboard when a notif is clicked. 
  });

  notificationCardAplBtn.addEventListener("click", (e) => {
    try {
      sessionStorage.setItem('openApplicant', appId); // Store the applicant that should be opened by the dashboard
    } catch (err) {
      console.warn('Could not set openApplicant in sessionStorage', err);
    }
    onNavigatePositionApplicants(pos); 
  });
}