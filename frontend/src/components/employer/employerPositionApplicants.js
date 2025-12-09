/**
 * Employer Position Applicants Component
 *  - Displays all created applicants for a given open job position
 *  - Allows adding, updating, and deleting applicants
 *  - Responsive design with mobile menu
 *  @module employerPositionApplicantPage
 *  @author Bentley Chai, Rainbow Peng
 *  @version 1.0.0
 */
import {updateApplicantStatus, deleteApplicant, getPositionApplicants, updateApplicantRank, createApplicant, updateApplicant, getUserPositions } from '../../services/positionApplicantServices.js';

export function createPositionApplicantsPage(user) {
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
          
          <!-- mobile hamburger button -->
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
      <main class="max-w-7xl mx-auto px-4 py-8">
        <!-- page header -->
        <div>
          <!-- Horizontal Bar Chart - Applicants -->
          <div class="flex justify-start mb-10" style="max-width: 90%; max-height: 50px; margin: 0 auto;">
            <canvas id="applicantStatusBarChart"></canvas>
          </div>
          
          <!-- stats cards -->
          <div class="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 mb-8">
              <div class="flex flex-row justify-center items-center gap-2 bg-gray-400 p-1 md:p-2 rounded-lg shadow">
                <p class=" text-xs md:text-sm font-bold text-white">Total Positions</p>
                <p id="stat-total" class="text-xs md:text-sm font-bold text-white">0</p>
              </div>
              <div class="flex flex-row gap-2 justify-center items-center bg-blue-600 p-1 md:p-2 rounded-lg shadow">
                <p class=" text-xs md:text-sm font-bold text-white">Applied</p>
                <p id="stat-applied" class="text-xs md:text-sm font-bold text-white">0</p>
              </div>
              <div class="flex flex-row gap-2 justify-center items-center bg-yellow-600 p-1 md:p-2 rounded-lg shadow">
                <p class=" text-xs md:text-sm font-bold text-white">Screening</p>
                <p id="stat-screening" class="text-xs md:text-sm font-bold text-white">0</p>
              </div>
              <div class="flex flex-row gap-2 justify-center items-center bg-purple-600 p-1 md:p-2 rounded-lg shadow">
                <p class=" text-xs md:text-sm font-bold text-white">Interview</p>
                <p id="stat-interview" class="text-xs md:text-sm font-bold text-white">0</p>
              </div>
              <div class="flex flex-row gap-2 justify-center items-center bg-green-600 p-1 md:p-2 rounded-lg shadow">
                <p class=" text-xs md:text-sm font-bold text-white">Offer</p>
                <p id="stat-offer" class="text-xs md:text-sm font-bold text-white">0</p>
              </div>
              <div class="flex flex-row gap-2 justify-center items-center bg-red-600 p-1 md:p-2 rounded-lg shadow">
                <p class=" text-xs md:text-sm font-bold text-white">Rejected</p>
                <p id="stat-rejected" class="text-xs md:text-sm font-bold text-white">0</p>
              </div>
            </div>
        </div>
        <div class="mb-6 flex justify-between items-center">
          <div>
            <h2 id="page-heading" class="text-2xl font-bold mb-2">--Position-- Applicants</h2>
            <p class="text-gray-600">Drag and drop to reorder applicants</p>
          </div>
          <button 
            id="add-apl-btn"
            class="bg-[--primary-color] text-white px-5 py-2.5 rounded-lg hover:bg-[--primary-color-hover] transition-colors text-sm">
            + Add Applicant
          </button>
        </div>

        <!-- applicants list -->
        <div id="applicants-container" class="space-y-4">
          <div class="text-center py-12">
            Loading applicants...
          </div>
        </div>
      </main>

      <!-- add/edit applicant modal -->
      <div id="applicant-modal" style="display: none;" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <h3 id="modal-title" class="text-2xl font-bold mb-6">Add New Applicant</h3>
          <form id="applicant-form" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- name -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input type="text" id="apl-name" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- status -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Current Status *
                </label>
                <select id="apl-status" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="applied">Applied</option>
                  <option value="screening">Screening</option>
                  <option id="apl-interview-status" value="interview">Interview</option>
                  <option value="offer">Offer</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <!-- interview date -->
              <div id="apl-interview-date-container" class="hidden">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Interview Date
                </label>
                <input type="date" id="apl-interview-date" min=${new Date().toISOString().split('T')[0]} 
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- connections -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Connections/Referrals
                </label>
                <input type="text" id="apl-connections" placeholder="e.g., John Doe (LinkedIn)"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- salary min -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Asking Minimum Salary ($)
                </label>
                <input type="number" id="apl-salary-min" min="0" placeholder="50000"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- salary max -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Asking Maximum Salary ($)
                </label>
                <input type="number" id="apl-salary-max" min="0" placeholder="70000"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>
            </div>

            <!-- notes (full width) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea id="apl-notes" rows="3" placeholder="Additional notes about this applicant..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>

            <!-- buttons -->
            <div class="flex gap-2 pt-4">
              <button type="submit"
                class="flex-1 bg-[--primary-color] text-white py-2 rounded-md hover:bg-[--primary-color-hover] font-medium transition-colors">
                Save
              </button>
              <button type="button" id="cancel-modal"
                class="flex-1 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400 font-medium transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

export async function initPositionApplicantsPage(user, pos, { onLogout, onBackToDashboard, onNavigateProfile, onNavigateHome, onNavigatePositionApplicants } = {}) {
  // set page heading
  document.getElementById('page-heading').textContent = pos.position + " Applicants";
  
  // load applicants sorted by rank
  await loadApplicants(user, pos, onNavigateHome);
  
  // logout
  document.getElementById('logout-btn').addEventListener('click', onLogout);

  // desktop navigation buttons
  document.getElementById('home-btn').addEventListener('click', onBackToDashboard);
  
  document.getElementById('profile-btn').addEventListener('click', onNavigateProfile);
  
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

  // mobile menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  
  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== '0px';
    
    if (isOpen) {
      // close menu
      mobileMenu.style.maxHeight = '0px';
      mobileMenu.style.opacity = '0';
      hamburgerIcon.style.transform = 'rotate(0deg)';
    } else {
      // open menu
      mobileMenu.style.color = 'white'
      mobileMenu.style.backgroundColor = 'var(--primary-color)';
      mobileMenu.style.maxHeight = '300px';
      mobileMenu.style.opacity = '1';
      hamburgerIcon.style.transform = 'rotate(90deg)';
    }
  });
  
  // close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.style.maxHeight = '0px';
      mobileMenu.style.opacity = '0';
      hamburgerIcon.style.transform = 'rotate(0deg)';
    }
  });
  
  // helper function to close menu with animation
  const closeMobileMenu = () => {
    mobileMenu.style.maxHeight = '0px';
    mobileMenu.style.opacity = '0';
    hamburgerIcon.style.transform = 'rotate(0deg)';
  };
  
  // mobile menu buttons
  document.getElementById('mobile-logout-btn').addEventListener('click', () => {
    closeMobileMenu();
    onLogout();
  });
  
  // mobile navigation menu items
  document.getElementById('mobile-home-btn').addEventListener('click', () => {
    closeMobileMenu();
    onBackToDashboard();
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
  
  document.getElementById('mobile-profile-btn').addEventListener('click', () => {
    closeMobileMenu();
    onNavigateProfile();
  });
  
  async function loadApplicants(user, pos, onNavigateHome) {
    const container = document.getElementById('applicants-container');
    const notificationContainer = document.getElementById("notifications-list");
    const mobileNotificationContainer = document.getElementById("mobile-notifications-list");

    try {
      // Load applicants for the current position
      const result = await getPositionApplicants(user.uid, pos.id);

      if (result.success && result.applicants.length > 0) {
        // sort by rank (ascending - lower rank number = higher priority)
        const allApplicants = result.applicants;
        updateApplicantStats(allApplicants);

        const sortedApplicants = result.applicants.sort((a, b) => a.rank - b.rank);
        displayApplicants(sortedApplicants, pos, user.uid);

        checkForOpenApplicant(); // Check if we need to go to a specific applicant from other pages' notifications

        // Load notifications
        let allPositions = [];
        let aggregatedApplicants = [];

        // Load all positions that the user (employer) has created
        const posResult = await getUserPositions(user.uid);
        if (posResult.success && posResult.positions.length > 0) {
          allPositions = posResult.positions;

          // Get applicants for each position
          for (const pos of allPositions) {
            try {
              const applicantsResult = await getPositionApplicants(user.uid, pos.id); // Get the applicants for this position
              if (applicantsResult.success && Array.isArray(applicantsResult.applicants)) {
                applicantsResult.applicants.forEach(a => {
                  // Add position ID to each applicant
                  a.posId = pos.id;
                  aggregatedApplicants.push(a); // Store all applicants 
                }); 
              }

            } catch (err) {
              console.warn('Failed to load applicants for pos', pos.id, err);
            }
          }
        }
        getNotifications(allPositions, aggregatedApplicants, onNavigatePositionApplicants, onNavigateHome);
      } else {
        container.innerHTML = `
          <div class="text-center py-12">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p class="text-lg font-medium mt-4 mb-2">No applicants yet</p>
            <p class="text-sm">Add applicants from the main dashboard</p>
          </div>
        `;
        notificationContainer.innerHTML = `
          <div>
            <p class="block px-4 py-2">No Upcoming Interviews</p>
          </div>
        `;
        mobileNotificationContainer.innerHTML = `
          <div>
            <p class="block px-4 py-2">No Upcoming Interviews</p>
          </div>
        `
      }
    } catch (error) {
      console.error("Error loading applicants:", error);
    }
  }
  
  function displayApplicants(applicants, pos, userId) {
    const container = document.getElementById('applicants-container');
    container.innerHTML = applicants.map(apl => createApplicantCard(apl)).join('');
    
    // add event listeners
    applicants.forEach(apl => {
      attachCardListeners(apl.id, pos, userId, apl);
    });
    
    // add drag and drop functionality
    setupDragAndDrop(container, pos, userId);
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
        sessionStorage.setItem('openApplicant', appId); // Store the application that should be opened by the dashboard
      } catch (err) {
        console.warn('Could not set openApplicant in sessionStorage', err);
      }
      onNavigatePositionApplicants(pos); 
    });
  }

  function checkForOpenApplicant() {
    let openApplicant = null;
    try {
      openApplicant = sessionStorage.getItem('openApplicant'); // Get applicant ID from session storage (from clicking notifications from other employer pages)
    } catch (err) {
      console.warn('Could not read openApplicant from sessionStorage', err);
    }

    if (!openApplicant) {
      const params = new URLSearchParams(window.location.search);
      openApplicant = params.get('openApplicant');
    }
    if (!openApplicant) return; // If there are no applicants to show, exit 

    const card = document.querySelector(`[data-applicant-id="${openApplicant}"]`);
    if (!card) return;

    setTimeout(() => { // Delay to ensure card can be rendered first
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('ring-4', 'ring-yellow-300', 'bg-yellow-50'); // Highlight applicant 

      try { card.focus({ preventScroll: true }); } catch (err) { /* ignore */ }

      setTimeout(() => {
        card.classList.remove('ring-4', 'ring-yellow-300', 'bg-yellow-50');
      }, 1000); // Remove the highlight after 1 second
    }, 100);

    // Cleanup the session storage
    try { sessionStorage.removeItem('openApplicant'); } catch (err) { /* ignore */}
  }

  // drag and drop functionality
  function setupDragAndDrop(container, pos, userId) {
    let draggedElement = null;
    let touchStartY = 0;
    
    const cards = container.querySelectorAll('[draggable="true"]');
    
    cards.forEach(card => {
      // desktop drag events
      card.addEventListener('dragstart', (e) => {
        draggedElement = card;
        card.style.opacity = '0.5';
        e.dataTransfer.effectAllowed = 'move';
      });
      
      card.addEventListener('dragend', (e) => {
        card.style.opacity = '1';
        draggedElement = null;
      });
      
      card.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        
        if (draggedElement && draggedElement !== card) {
          const rect = card.getBoundingClientRect();
          const midpoint = rect.top + rect.height / 2;
          
          if (e.clientY < midpoint) {
            card.style.borderTop = '3px solid var(--primary-color)';
            card.style.borderBottom = '';
          } else {
            card.style.borderBottom = '3px solid var(--primary-color)';
            card.style.borderTop = '';
          }
        }
      });
      
      card.addEventListener('dragleave', (e) => {
        card.style.borderTop = '';
        card.style.borderBottom = '';
      });
      
      card.addEventListener('drop', async (e) => {
        e.preventDefault();
        card.style.borderTop = '';
        card.style.borderBottom = '';
        
        if (draggedElement && draggedElement !== card) {
          await swapRanks(draggedElement, card, userId, pos);
        }
      });

      // mobile touch events
      card.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
        draggedElement = card;
        card.style.opacity = '0.5';
        card.style.transform = 'scale(1.05)';
      }, { passive: true });

      card.addEventListener('touchmove', (e) => {
        if (!draggedElement) return;
        
        e.preventDefault();
        const touch = e.touches[0];
        const currentY = touch.clientY;
        
        // find the card under the touch point
        const elementAtPoint = document.elementFromPoint(touch.clientX, currentY);
        const targetCard = elementAtPoint?.closest('[draggable="true"]');
        
        // clear all borders first
        cards.forEach(c => {
          c.style.borderTop = '';
          c.style.borderBottom = '';
        });
        
        if (targetCard && targetCard !== draggedElement) {
          const rect = targetCard.getBoundingClientRect();
          const midpoint = rect.top + rect.height / 2;
          
          if (currentY < midpoint) {
            targetCard.style.borderTop = '3px solid var(--primary-color)';
          } else {
            targetCard.style.borderBottom = '3px solid var(--primary-color)';
          }
        }
      }, { passive: false });

      card.addEventListener('touchend', async (e) => {
        if (!draggedElement) return;
        
        const touch = e.changedTouches[0];
        const elementAtPoint = document.elementFromPoint(touch.clientX, touch.clientY);
        const targetCard = elementAtPoint?.closest('[draggable="true"]');
        
        // clear styles
        card.style.opacity = '1';
        card.style.transform = '';
        cards.forEach(c => {
          c.style.borderTop = '';
          c.style.borderBottom = '';
        });
        
        if (targetCard && targetCard !== draggedElement) {
          await swapRanks(draggedElement, targetCard, userId, pos);
        }
        
        draggedElement = null;
      });
    });
  }

  async function swapRanks(draggedCard, targetCard, userId, pos) {
    const draggedId = draggedCard.dataset.applicantId;
    const draggedRank = parseInt(draggedCard.dataset.rank);
    const targetRank = parseInt(targetCard.dataset.rank);
    
    const result = await updateApplicantRank(userId, draggedId, pos.id, targetRank, draggedRank);
    
    if (result.success) {
      await loadApplicants(user, pos);
    } else {
      alert('Failed to update rank. Please try again.');
    }
  }

  // applicant card listeners
  function attachCardListeners(aplId, pos, userId, applicantData) {
    // delete applicant
    document.getElementById(`delete-${aplId}`).addEventListener('click', async () => {
      if (confirm('Are you sure you want to delete this applicant? This cannot be undone.')) {
        const result = await deleteApplicant(aplId, pos.id);
        if (result.success) {
          await loadApplicants(user, pos); // reload to refresh list
        }
      }
    });

    // edit applicant
    document.getElementById(`edit-${aplId}`).addEventListener('click', () => {
      openModalForEdit(applicantData, pos, userId);
    });

    // status change
    const statusSelect = document.querySelector(`.status-select[data-applicant-id="${aplId}"]`);
    if (statusSelect) {
      statusSelect.addEventListener('change', async (e) => {
        const newStatus = e.target.value;
        const result = await updateApplicantStatus(aplId, pos.id, newStatus);
        if (result.success) {
          await loadApplicants(user, pos); // reload to show updated status
        } else {
          alert('Failed to update status');
          await loadApplicants(user, pos); // reload to revert
        }
      });
    }


  }


  // Interview Date Modals setup
  // status selection - remove visibility of interview date when selecting non-interview status
  const modalaplStatusDropdown = document.getElementById('apl-status')
  const modalaplStatusOptions = modalaplStatusDropdown.querySelectorAll('option:not(#apl-interview-status)');
  const aplinterviewDateContainer = document.getElementById("apl-interview-date-container");
  modalaplStatusOptions.forEach(option => {
    option.addEventListener('click', () => {
      var aplinterviewDateInput = document.getElementById("apl-interview-date");
      aplinterviewDateInput.value = aplinterviewDateInput.defaultValue;
      aplinterviewDateContainer.classList.add("hidden");
      
    });
  });

  // interview status - show interview date input
  const modalaplInterviewStatus = document.getElementById('apl-interview-status');
  modalaplInterviewStatus.addEventListener('click', () => {
    aplinterviewDateContainer.classList.remove("hidden");
  })


  // modal functions
  function openModalForEdit(applicantData, pos, userId) {
    const modal = document.getElementById('applicant-modal');
    const modalTitle = document.getElementById('modal-title');
    const form = document.getElementById('applicant-form');
    
    modalTitle.textContent = 'Edit Applicant';

    // if applicant is interview status - show interview date
    const interviewDateInp = document.getElementById('apl-interview-date-container');
    if (applicantData.status === 'interview') {
      interviewDateInp.classList.remove('hidden');
    } else {
      interviewDateInp.classList.add('hidden');
    }
    
    // populate form with existing data
    document.getElementById('apl-name').value = applicantData.name || '';
    document.getElementById('apl-status').value = applicantData.status || 'applied';
    document.getElementById('apl-connections').value = applicantData.connections || '';
    document.getElementById('apl-interview-date').value = applicantData.interviewDate;
    document.getElementById('apl-salary-min').value = applicantData.askingSalaryMin || '';
    document.getElementById('apl-salary-max').value = applicantData.askingSalaryMax || '';
    document.getElementById('apl-notes').value = applicantData.notes || '';
    
    modal.style.display = 'flex';
    
    // store edit mode data
    form.dataset.mode = 'edit';
    form.dataset.applicantId = applicantData.id;
    form.dataset.currentRank = applicantData.rank || 1;
  }

  function openModalForAdd(pos, userId) {
    const modal = document.getElementById('applicant-modal');
    const modalTitle = document.getElementById('modal-title');
    const form = document.getElementById('applicant-form');
    
    modalTitle.textContent = 'Add New Applicant';
    form.reset();
    modal.style.display = 'flex';
    
    // store add mode data
    form.dataset.mode = 'add';
    delete form.dataset.applicantId;
  }

  function closeModal() {
    const modal = document.getElementById('applicant-modal');
    const form = document.getElementById('applicant-form');
    const interviewDateInp = document.getElementById('apl-interview-date-container');

    modal.style.display = 'none';
    interviewDateInp.classList.add('hidden');

    form.reset();
    delete form.dataset.mode;
    delete form.dataset.applicantId;
  }

  // add applicant button
  document.getElementById('add-apl-btn').addEventListener('click', () => {
    openModalForAdd(pos, user.uid);
  });

  // cancel modal
  document.getElementById('cancel-modal').addEventListener('click', closeModal);

  // form submission
  document.getElementById('applicant-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
      name: document.getElementById('apl-name').value,
      status: document.getElementById('apl-status').value,
      interviewDate: document.getElementById('apl-interview-date').value,
      connections: document.getElementById('apl-connections').value || 'None',
      askingSalaryMin: parseInt(document.getElementById('apl-salary-min').value) || null,
      askingSalaryMax: parseInt(document.getElementById('apl-salary-max').value) || null,
      notes: document.getElementById('apl-notes').value || ''
    };

    const form = e.target;
    const mode = form.dataset.mode;
    
    if (mode === 'add') {
      // get current applicants to determine next rank
      const applicantsResult = await getPositionApplicants(user.uid, pos.id);
      const nextRank = applicantsResult.success && applicantsResult.applicants.length > 0
        ? Math.max(...applicantsResult.applicants.map(a => a.rank || 0)) + 1
        : 1;
      
      formData.rank = nextRank;
      
      const result = await createApplicant(user.uid, pos.id, formData);
      if (result.success) {
        closeModal();
        await loadApplicants(user, pos);
      } else {
        alert('Failed to create applicant: ' + (result.error || 'Unknown error'));
      }
    } else if (mode === 'edit') {
      const applicantId = form.dataset.applicantId;
      const currentRank = parseInt(form.dataset.currentRank);
      
      // keep the current rank when editing (don't change it)
      formData.rank = currentRank;
      
      const result = await updateApplicant(user.uid, applicantId, pos.id, formData);
      if (result.success) {
        closeModal();
        await loadApplicants(user, pos);
      } else {
        alert('Failed to update applicant: ' + (result.error || 'Unknown error'));
      }
    }
  });
}

function createApplicantCard(apl) {
  const dateApplied = apl.dateApplied?.toDate?.() || new Date();
  const daysAgo = Math.floor((new Date() - dateApplied) / (1000 * 60 * 60 * 24));
  
  // format salary range
  const salaryRange = (apl.askingSalaryMin && apl.askingSalaryMax) 
    ? `$${apl.askingSalaryMin.toLocaleString()} - $${apl.askingSalaryMax.toLocaleString()}`
    : (apl.askingSalaryMin ? `$${apl.askingSalaryMin.toLocaleString()}+` : 'Not specified');
  
  return `
    <div class="bg-white rounded-lg shadow border border-gray-200 p-6 cursor-move" draggable="true" data-applicant-id="${apl.id}" data-rank="${apl.rank}">
      <div class="flex justify-between items-start mb-4">
        <div class="flex-1">
          <div class="flex items-center gap-3 mb-2">
            <span class="flex-shrink-0 w-8 h-8 rounded-full bg-[--primary-color] text-white flex items-center justify-center font-bold text-sm">
              ${apl.rank}
            </span>
            <h3 class="text-xl font-bold">${apl.name}</h3>
          </div>
          <div class="flex items-center gap-2">
            <select class="status-select px-3 py-1 rounded-full text-sm font-medium border border-gray-300" data-applicant-id="${apl.id}">
              <option value="applied" ${apl.status === 'applied' ? 'selected' : ''}>Applied</option>
              <option value="screening" ${apl.status === 'screening' ? 'selected' : ''}>Screening</option>
              <option value="interview" ${apl.status === 'interview' ? 'selected' : ''}>Interview</option>
              <option value="offer" ${apl.status === 'offer' ? 'selected' : ''}>Offer</option>
              <option value="rejected" ${apl.status === 'rejected' ? 'selected' : ''}>Rejected</option>
            </select>
            <span class="text-sm text-gray-500">Applied ${daysAgo} days ago</span>
          </div>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div class="flex items-start gap-2 text-gray-700">
          <svg class="w-5 h-5 mt-0.5 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <span class="font-medium">Salary Range:</span>
            <p class="text-sm">${salaryRange}</p>
          </div>
        </div>
        
        ${apl.connections && apl.connections !== 'None' ? `
          <div class="flex items-start gap-2 text-gray-700">
            <svg class="w-5 h-5 mt-0.5 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <div>
              <span class="font-medium">Connection:</span>
              <p class="text-sm">${apl.connections}</p>
            </div>
          </div>
        ` : ''}
      </div>
      
      ${apl.notes ? `
        <div class="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <p class="text-xs font-medium text-gray-700 mb-1">Notes:</p>
          <p class="text-sm text-gray-600">${apl.notes}</p>
        </div>
      ` : ''}
      
      <div class="flex gap-3 mt-4 pt-4 border-t border-gray-200">
        <button id="edit-${apl.id}" class="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </button>
        <button id="delete-${apl.id}" class="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Delete
        </button>
      </div>
    </div>
  `;
}

function updateApplicantStats(applicants, posId) {
  const stats = {
    total: applicants.length,
    applied: applicants.filter(a => a.status === 'applied').length,
    screening: applicants.filter(a => a.status === 'screening').length,
    interview: applicants.filter(a => a.status === 'interview').length,
    offer: applicants.filter(a => a.status === 'offer').length,
    rejected: applicants.filter(a => a.status === 'rejected').length
  };
  
  document.getElementById('stat-total').textContent = stats.total;
  document.getElementById('stat-applied').textContent = stats.applied;
  document.getElementById('stat-screening').textContent = stats.screening;
  document.getElementById('stat-interview').textContent = stats.interview;
  document.getElementById('stat-offer').textContent = stats.offer;
  document.getElementById('stat-rejected').textContent = stats.rejected;

  // create donut chart of statuses
  createHorizontalBarChart(stats, posId);
}

// Create Horizontal Bar Chart of Applicant Status for a Position
function createHorizontalBarChart(stats) {
  const ctx = document.getElementById('applicantStatusBarChart');

  // destroy existing chart if it exists
  const chartId = `applicants`;

  if (!window.statusChart) window.statusChart = {};

  if (window.statusChart[chartId]) {
    window.statusChart[chartId].destroy();
  }
    
// donut chart creation for applicant status
  window.statusChart[chartId] = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [''], // a single bar
      datasets: [
        {
          label: 'Applied',
          data: [stats.applied],
          backgroundColor: 'rgba(59, 130, 246, 0.8)',
          borderColor: 'rgb(59, 130, 246)',
          borderWidth: 1,
          maxBarThickness: 25
        },
        {
          label: 'Screening',
          data: [stats.screening],
          backgroundColor: 'rgba(234, 179, 8, 0.8)',
          borderColor: 'rgb(234, 179, 8)',
          borderWidth: 1,
          maxBarThickness: 25
        },
        {
          label: 'Interview',
          data: [stats.interview],
          backgroundColor: 'rgba(168, 85, 247, 0.8)',
          borderColor: 'rgb(168, 85, 247)',
          borderWidth: 1,
          maxBarThickness: 25
        },
        {
          label: 'Offer',
          data: [stats.offer],
          backgroundColor: 'rgba(34, 197, 94, 0.8)',
          borderColor: 'rgb(34, 197, 94)',
          borderWidth: 1,
          maxBarThickness: 25
        },
        {
          label: 'Rejected',
          data: [stats.rejected],
          backgroundColor: 'rgba(239, 68, 68, 0.8)',
          borderColor: 'rgb(239, 68, 68)',
          borderWidth: 1,
          maxBarThickness: 25
        }
      ]
    },
    options: {
      indexAxis: 'y', // make it horizontal
      responsive: true,
      maintainAspectRatio: false,
      resizeDelay: 3,

      scales: {
        x: {
          stacked: true,
          grid: {
            display: false,
            drawTicks: false
          },
          ticks: {display: false},
          border: {
            display: false
          }
        },
        y: {
          stacked: true,
          grid: {
            display: false,
            drawTicks: false,
          },
          ticks: {display: false},
          border: {
            display: false
          }
        }
      },

      plugins: {
        legend: {
          position: 'none',
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              const label = context.dataset.label || '';
              const value = context.raw || 0;

              const total =
                stats.applied +
                stats.screening +
                stats.interview +
                stats.offer +
                stats.rejected;

              const percentage = total > 0
                ? ((value / total) * 100).toFixed(1):0;

              return `${label}: ${value} (${percentage}%)`;
            }
          }
        }
      },

    }
  });
}
