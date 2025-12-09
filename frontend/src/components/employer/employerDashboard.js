/**
 * Employer Dashboard Component
 *  - Displays job position opening, stats, and charts for employerss
 *  - Allows adding, updating, and deleting positions
 *  - Responsive design with mobile menu
 *  - built from job-seeker dashboard component as template
 *  @module employerDashboard
 *  @author Bentley Chai, Rainbow Peng
 *  @version 1.0.0
 */
import { getUserPositions, updatePositionStatus, deletePosition, getPositionApplicants, updateApplicantRank } from '../../services/positionApplicantServices.js';
import { createPositionApplicantsPage, initPositionApplicantsPage} from './employerPositionApplicants.js'
import Chart from 'chart.js/auto';

const app = document.querySelector("#app");

export function createEmployerDashboard(user) {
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
        <div class="flex flex-col md:flex-row gap-6">
          <!-- donut chart -->
          <div class="bg-white p-6 rounded-lg shadow mb-8 md:w-3/5">
            <h2 class="text-xl font-bold mb-4">My Positions Status Overview</h2>
            <div class="flex justify-center items-center" style="max-width: 400px; margin: 0 auto;">
              <canvas id="statusDonutChart"></canvas>
            </div>
          </div>

          <!-- stats cards -->
          <div class="grid grid-cols-2 gap-2 md:gap-4 mb-8 md:w-2/5">
              <div class="flex flex-col justify-center bg-white p-3 md:p-6 rounded-lg shadow">
                <p class=" text-xs md:text-base">Total Positions</p>
                <p id="stat-total" class="text-xl md:text-3xl font-bold text-gray-800">0</p>
              </div>
              <div class="flex flex-col justify-center bg-white p-3 md:p-6 rounded-lg shadow">
                <p class=" text-xs md:text-base">Open</p>
                <p id="stat-open" class="text-xl md:text-3xl font-bold text-blue-600">0</p>
              </div>
              <div class="flex flex-col justify-center bg-white p-3 md:p-6 rounded-lg shadow">
                <p class=" text-xs md:text-base">Filled</p>
                <p id="stat-filled" class="text-xl md:text-3xl font-bold text-green-600">0</p>
              </div>
              <div class="flex flex-col justify-center bg-white p-3 md:p-6 rounded-lg shadow">
                <p class=" text-xs md:text-base">Withdrawn</p>
                <p id="stat-withdrawn" class="text-xl md:text-3xl font-bold text-red-600">0</p>
              </div>
          </div>
        </div>

        <!-- add position and applicants buttons and filters -->
        <div class="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 class="text-2xl font-bold text">My Positions</h2>
          <div class="flex flex-wrap gap-2 relative">

            <!-- filter dropdown button -->
            <button id="dropdownDefaultButton" class=" bg-white border border-gray-300 hover:bg-gray-50 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center" type="button">
              <span id="filter-label">All Positions</span>
              <svg class="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
              </svg>
            </button>
            
            <!-- filter dropdown menu -->
            <div id="dropdown-filter" class="z-10 hidden absolute bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44">
              <ul class="py-2 text-sm" aria-labelledby="dropdownDefaultButton">
                <li>
                  <a href="#" data-status="" class="block px-4 py-2 hover:bg-gray-100">All Positions</a>
                </li>
                <li>
                  <a href="#" data-status="open" class="block px-4 py-2 hover:bg-gray-100">Open</a>
                </li>
                <li>
                  <a href="#" data-status="filled" class="block px-4 py-2 hover:bg-gray-100">Filled</a>
                </li>
              </ul>
            </div>
            
            <button 
              id="add-pos-btn"
              class="bg-[--primary-color] text-white px-5 py-2.5 rounded-lg hover:bg-[--primary-color-hover] transition-colors text-sm"
            >
              + Add Position
            </button>
            
          </div>
        </div>

        <!-- positions list -->
        <div id="positions-container" class="space-y-4">
          <div class="text-center py-12 ">
            Loading Positions...
          </div>
        </div>
      </main>

      <!-- add Position modal -->
      <div id="add-pos-modal" style="display: none;" class="fixed inset-0 bg-black bg-opacity-50 items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <h3 class="text-2xl font-bold mb-6">Add New Position</h3>
          <form id="add-pos-form" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- company name -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Company Name *
                </label>
                <input type="text" id="pos-company" required disabled
                  value="${user.companyName}"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-gray-600 cursor-not-allowed">
              </div>

              <!-- industry -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Industry
                </label>
                <input type="text" id="pos-industry" placeholder="e.g., Technology, Finance"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- position -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Position Title *
                </label>
                <input type="text" id="pos-position" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- position level -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Position Level *
                </label>
                <select id="pos-position-level" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select level</option>
                  <option value="entry">Entry Level</option>
                  <option value="mid">Mid Level</option>
                  <option value="senior">Senior Level</option>
                  <option value="lead">Lead</option>
                  <option value="manager">Manager</option>
                  <option value="director">Director</option>
                </select>
              </div>

              <!-- status -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Current Status *
                </label>
                <select id="pos-status" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="open">Open</option>
                  <option value="filled">Filled</option>
                  <option value="withdrawn">Withdrawn</option>
                </select>
              </div>

              <!-- salary min -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Minimum Salary ($)
                </label>
                <input type="number" id="pos-salary-min" min="0" placeholder="50000"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- salary max -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Maximum Salary ($)
                </label>
                <input type="number" id="pos-salary-max" min="0" placeholder="70000"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>
            </div>

            <!-- notes (full width) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea id="pos-notes" rows="3" placeholder="Additional notes about this position..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>

            <!-- buttons -->
            <div class="flex gap-2 pt-4">
              <button type="submit"
                class="flex-1 bg-[--primary-color] text-white py-2 rounded-md hover:bg-[--primary-color-hover] font-medium transition-colors">
                Add Position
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

export async function initEmployerDashboard(user, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants) {
  let allPositions = [];
  
  // load Positions
  await loadPositions(user);
  
  // add position button
  document.getElementById('add-pos-btn').addEventListener('click', () => {
    document.getElementById('add-pos-modal').style.display = 'flex';
  });
  
  // cancel position modal
  document.getElementById('cancel-modal').addEventListener('click', () => {
    document.getElementById('add-pos-modal').style.display = 'none';
    document.getElementById('add-pos-form').reset();
  });

  // filter button dropdown toggle
  const dropdownButton = document.getElementById('dropdownDefaultButton');
  const dropdown = document.getElementById('dropdown-filter');
  const filterLabel = document.getElementById('filter-label');
  
  dropdownButton.addEventListener('click', (e) => {
    e.stopPropagation();
    
    // toggle dropdown visibility
    const isHidden = dropdown.classList.contains('hidden');
    
    if (isHidden) {
      // show dropdown and position it
      dropdown.classList.remove('hidden');
      
      // get button and dropdown dimensions
      const buttonRect = dropdownButton.getBoundingClientRect();
      const dropdownHeight = dropdown.offsetHeight;
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - buttonRect.bottom;
      const spaceAbove = buttonRect.top;
      
      // position dropdown based on available space
      if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
        // position above the button
        dropdown.style.bottom = 'calc(100% + 4px)';
        dropdown.style.top = 'auto';
      } else {
        // position below the button (default)
        dropdown.style.top = 'calc(100% + 4px)';
        dropdown.style.bottom = 'auto';
      }
    } else {
      dropdown.classList.add('hidden');
    }
  });
  
  // close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && !dropdownButton.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });
  
  // filter Positionss
  const filterLinks = dropdown.querySelectorAll('a[data-status]');
  filterLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const status = link.getAttribute('data-status');
      filterLabel.textContent = link.textContent;
      dropdown.classList.add('hidden');
      filterPositions(allPositions, status, user, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants);
    });
  });
  
  // submit form
  document.getElementById('add-pos-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleAddPosition(user.uid, user.companyName);
  });
  
  // logout
  document.getElementById('logout-btn').addEventListener('click', onLogout);

  // desktop navigation buttons
  document.getElementById('home-btn').addEventListener('click', onNavigateHome);
  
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

  // mobile menu toggle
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
    onNavigateHome();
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
  
  async function loadPositions(user) {
    const container = document.getElementById('positions-container');
    const notificationContainer = document.getElementById("notifications-list");
    const mobileNotificationContainer = document.getElementById("mobile-notifications-list");
    const result = await getUserPositions(user.uid);
    
    if (result.success && result.positions.length > 0) {
      allPositions = result.positions;
      
      // update stats
      updateStats(result.positions);
      
      // display positions
      await displayPositions(result.positions, user, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants);

      // If a notification requested that a specific position be opened, handle it
      checkForOpenPos(); // This will run when the dashboard is loaded, so when navigating back from profile page notification click, this will run.

    } else {
      container.innerHTML = `
        <div class="text-center py-12 ">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p class="text-lg font-medium mt-4 mb-2">No Positions yet</p>
          <p class="text-sm">Click "Add Position" to get started tracking your job postings!</p>
        </div>
      `;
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
}  



async function displayPositions(positions, user, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants) {
  const container = document.getElementById('positions-container');
  container.innerHTML = positions.map(pos => createPositionCard(pos)).join('');
  
  // add event listeners
  positions.forEach(pos => {
    attachCardListeners(user, pos, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants);
  });

  var allApplicants = [];

  // get applicants for each position and display top 3 by rank
  for (let pos of positions) {
    let results = await getPositionApplicants(user.uid, pos.id);

    if (results.success && results.applicants.length > 0) {
      let allPosApps = results.applicants;
      allApplicants.push(...allPosApps);

      updateApplicantStats(allPosApps, pos.id);

      // sort by rank (ascending - lower rank number = higher priority)
      const sortedApplicants = results.applicants.sort((a, b) => a.rank - b.rank);
      const topApplicants = sortedApplicants.slice(0, 3);
      displayTopApplicants(topApplicants, pos.id, user);
    }
  }
  

  getNotifications(positions, allApplicants, onNavigatePositionApplicants);
}
  
function filterPositions(positions, status, user, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants) {
  if (!status) {
    displayPositions(positions, user, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants);
  } else {
    const filtered = positions.filter(pos => pos.status === status);
    displayPositions(filtered, user, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants);
  }
}


// Notifications
function getNotifications(positions, applications, onNavigatePositionApplicants) {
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
    displayNotifications(positions, sorted, onNavigatePositionApplicants);
  }
}

function displayNotifications(positions, applications, onNavigatePositionApplicants) {
  //get desktop and mobile notifications lists
  const container = document.getElementById("notifications-list");
  const mobileContainer = document.getElementById("mobile-notifications-list")

  //create notification cards for mobile and desktop
  container.innerHTML = applications.map(app => createNotificationCard(positions.find(pos => pos.id == app.posId), app, "desktop")).join('');
  mobileContainer.innerHTML = applications.map(app => createNotificationCard(positions.find(pos => pos.id == app.posId), app, "mobile")).join('');

  //attach listeners to clicks on notifications
  applications.forEach(app => {
    attachNotificationListeners(positions.find(pos => pos.id == app.posId), app.id, "desktop", onNavigatePositionApplicants);
    attachNotificationListeners(positions.find(pos => pos.id == app.posId), app.id, "mobile", onNavigatePositionApplicants);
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

let currentlyExpandedPosId = null; // Keep track of the currently expanded card
function attachNotificationListeners(pos, appId, format, onNavigatePositionApplicants) {
  const notificationDropdown = document.getElementById('notifications-list');
  const mobileNotificationDropdown = document.getElementById('mobile-notifications-list');
  const notificationCardPosBtn = document.getElementById(`${pos.id}-${appId}-btn-${format}notification`);
  const notificationCardAplBtn = document.getElementById(`${appId}-btn-${format}notification`);
  const mainDetails = document.getElementById(`card-details-${pos.id}`);
  const mainExpandIcon = document.getElementById(`expand-icon-${pos.id}`);
  const notificationCardViewAllBtn = document.getElementById(`applicant-buttons-${pos.id}`);
  
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeMobileMenu = () => {
    mobileMenu.style.maxHeight = '0px';
    mobileMenu.style.opacity = '0';
    hamburgerIcon.style.transform = 'rotate(0deg)';
  };

  notificationCardPosBtn.addEventListener('click', () => {
    notificationDropdown.classList.add('hidden'); // Close notifications panel
    mobileNotificationDropdown.classList.add('hidden');
    closeMobileMenu();

    // If a different card is expanded, collapse it first
    if (currentlyExpandedPosId && currentlyExpandedPosId !== pos.id) {
      const prevDetails = document.getElementById(`card-details-${currentlyExpandedPosId}`);
      const prevIcon = document.getElementById(`expand-icon-${currentlyExpandedPosId}`);
      const prevViewAllBtn = document.getElementById(`applicant-buttons-${currentlyExpandedPosId}`);
      if (prevDetails && prevIcon) {
        prevDetails.classList.add('hidden');
        prevIcon.style.transform = 'rotate(0deg)';
        prevViewAllBtn.classList.add('hidden');
      }
    }

    // Expand this card if it's not already expanded (if the user clicks on the same notification again, the application stays expanded)
    mainDetails.classList.remove('hidden');
    mainExpandIcon.style.transform = 'rotate(180deg)';
    notificationCardViewAllBtn.classList.remove('hidden')
    currentlyExpandedPosId = pos.id; // update the expanded card
  });

  notificationCardAplBtn.addEventListener("click", (e) => {
    try {
      sessionStorage.setItem('openApplicant', appId); // Store the applicant that should be opened by the dashboard (called openApplicant to avoid confusion with openApp from jobseeker side)
    } catch (err) {
      console.warn('Could not set openApplicant in sessionStorage', err);
    }
    onNavigatePositionApplicants(pos); // This is actually showPositionApplicants from the main app. Thus, this takes us to the position applicants page when a notif is clicked. 
  });
}


function createPositionCard(pos) {
  const statusColors = {
    open: 'bg-blue-100 text-blue-800',
    filled: 'bg-green-100 text-green-800',
    withdrawn: 'bg-red-100 text-red-800'
  };
  
  const datePosted = pos.datePosted?.toDate?.() || new Date();
  const daysAgo = Math.floor((new Date() - datePosted) / (1000 * 60 * 60 * 24));
  
  // format salary range
  const salaryRange = (pos.salaryMin && pos.salaryMax) 
    ? `$${pos.salaryMin.toLocaleString()} - $${pos.salaryMax.toLocaleString()}`
    : (pos.salaryMin ? `$${pos.salaryMin.toLocaleString()}+` : 'Not specified');
  
  return `
    <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
      <!-- Collapsed View - Always Visible -->
      <div class="p-4 cursor-pointer hover:bg-gray-50 transition-colors" id="card-header-${pos.id}">
        <div class="flex justify-between items-start gap-3">
          <div class="flex-1 min-w-0">
            <h3 class="text-lg font-bold truncate">${pos.position}</h3>
            <div class="flex items-start gap-2">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <div class="flex-1">
                <span class="text-sm truncate">Level: ${pos.positionLevel.charAt(0).toUpperCase() + pos.positionLevel.slice(1)}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 mt-2 text-xs ">
              <p>Posted ${daysAgo}d ago</p>
            </div>
            
            <!-- view applicants button - shown when expanded -->
            <div id="applicant-buttons-${pos.id}" class="hidden mt-3">
              <button 
                id="view-apl-btn-${pos.id}"
                class="w-full bg-[--primary-color] text-white px-4 py-2 rounded-lg hover:bg-[--primary-color-hover] transition-colors text-sm flex flex-row gap-2 justify-center">
                <svg class="fill-white" width="16px" height="16px" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.545 15.467l-3.779-3.779a6.15 6.15 0 0 0 .898-3.21c0-3.417-2.961-6.377-6.378-6.377A6.185 6.185 0 0 0 2.1 8.287c0 3.416 2.961 6.377 6.377 6.377a6.15 6.15 0 0 0 3.115-.844l3.799 3.801a.953.953 0 0 0 1.346 0l.943-.943c.371-.371.236-.84-.135-1.211zM4.004 8.287a4.282 4.282 0 0 1 4.282-4.283c2.366 0 4.474 2.107 4.474 4.474a4.284 4.284 0 0 1-4.283 4.283c-2.366-.001-4.473-2.109-4.473-4.474z"/>
                </svg>
                View Applicants
              </button>
            </div>
          </div>
          <div class="flex flex-col items-end gap-2">
            <span class="px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusColors[pos.status] || statusColors.applied}">
              ${pos.status.charAt(0).toUpperCase() + pos.status.slice(1)}
            </span>
            <svg id="expand-icon-${pos.id}" class="w-5 h-5 text-gray-400 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
      
      <!-- expanded view - hidden by default -->
      <div id="card-details-${pos.id}" class="hidden border-t border-gray-200">
        <div class="p-4 space-y-4">
          <!-- Horizontal Bar Chart - Applicants -->
          <div class="flex justify-start" style="max-width: 90%; max-height: 50px; margin: 0 auto;">
            <canvas id="applicantStatusBarChart-${pos.id}"></canvas>
          </div>

          <!-- top 3 applicants by rank -->
          <div id="top-applicants-${pos.id}">
            <!-- Applicants will be inserted here -->
          </div>

          <!-- notes -->
          ${pos.notes ? `
            <div class="p-3 bg-gray-50 rounded">
              <p class="text-xs font-medium text-gray-700 mb-1">Notes:</p>
              <p class="text-sm text-gray-600">${pos.notes}</p>
            </div>
          ` : ''}
          
          <!-- actions -->
          <div class="flex flex-col sm:flex-row gap-3 pt-3 border-t border-gray-200">
            <div class="flex-1 relative">
              <label class="block text-xs font-medium text-gray-700 mb-1">Update Status</label>
              
              <!-- update status dropdown button -->
              <button id="dropdownStatusButton-${pos.id}" class="w-full bg-white border border-gray-300 hover:bg-gray-50 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center justify-between" type="button">
                <span id="status-label-${pos.id}">${pos.status.charAt(0).toUpperCase() + pos.status.slice(1)}</span>
                <svg class="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
                </svg>
              </button>
              
              <!-- update status dropdown menu -->
              <div id="dropdown-update-status-${pos.id}" class="z-10 hidden absolute  divide-y divide-gray-100 rounded-lg shadow-xl w-full">
                <ul class="py-2 text-sm" aria-labelledby="dropdownStatusButton-${pos.id}">
                  <li>
                    <a href="#" data-status="open" class="block px-4 py-2 hover:bg-[--primary-color-hover]">Open</a>
                  </li>
                  <li>
                    <a href="#" data-status="filled" class="block px-4 py-2 hover:bg-[--primary-color-hover]">Filled</a>
                  </li>
                  <li>
                    <a href="#" data-status="withdrawn" class="block px-4 py-2 hover:bg-[--primary-color-hover]">Withdrawn</a>
                  </li>
                </ul>
              </div>
            </div>
            <div class="flex items-end">
              <button id="delete-${pos.id}" class="w-full sm:w-auto bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// position cards
function attachCardListeners(user, pos, onLogout, onNavigateHome, onNavigateProfile, onNavigatePositionApplicants) {
  // expand/collapse card
  const header = document.getElementById(`card-header-${pos.id}`);
  const details = document.getElementById(`card-details-${pos.id}`);
  const expandIcon = document.getElementById(`expand-icon-${pos.id}`);
  
  header.addEventListener('click', () => {
    const isExpanded = !details.classList.contains('hidden');
    const applicantButtons = document.getElementById(`applicant-buttons-${pos.id}`);
    
    if (isExpanded) {
      // collapse
      details.classList.add('hidden');
      expandIcon.style.transform = 'rotate(0deg)';
      // hide applicant buttons
      if (applicantButtons) {
        applicantButtons.classList.add('hidden');
      }
    } else {
      // expand
      details.classList.remove('hidden');
      expandIcon.style.transform = 'rotate(180deg)';
      // show applicant button
      if (applicantButtons) {
        applicantButtons.classList.remove('hidden');
      }
    }
  });
  
  // status dropdown toggle
  const statusButton = document.getElementById(`dropdownStatusButton-${pos.id}`);
  const statusDropdown = document.getElementById(`dropdown-update-status-${pos.id}`);
  const statusLabel = document.getElementById(`status-label-${pos.id}`);
  
  statusButton.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = statusDropdown.classList.contains('hidden');
    
    if (isHidden) {
      // show above
      statusDropdown.style.backgroundColor = 'var(--primary-color)';
      statusDropdown.style.color = 'white';
      statusDropdown.style.bottom = '100%';
      statusDropdown.style.top = 'auto';
      statusDropdown.style.marginBottom = '0.5rem';
      
      statusDropdown.classList.remove('hidden');
    } else {
      statusDropdown.classList.add('hidden');
    }
  });
  
  // close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!statusButton.contains(e.target) && !statusDropdown.contains(e.target)) {
      statusDropdown.classList.add('hidden');
    }
  });
  
  // status selection
  const statusOptions = statusDropdown.querySelectorAll('a[data-status]');
  statusOptions.forEach(option => {
    option.addEventListener('click', async (e) => {
      e.preventDefault();
      const newStatus = e.target.getAttribute('data-status');
      statusLabel.textContent = newStatus.charAt(0).toUpperCase() + newStatus.slice(1);
      statusDropdown.classList.add('hidden');
      
      const result = await updatePositionStatus(pos.id, newStatus);
      if (result.success) {
        location.reload(); // reload to refresh stats
      }
    });
  });
  
  // delete position
  document.getElementById(`delete-${pos.id}`).addEventListener('click', async () => {
    if (confirm('Are you sure you want to delete this Position? This cannot be undone.')) {
      const result = await deletePosition(pos.id);
      if (result.success) {
        location.reload(); // reload to refresh list
      }
    }
  });

  // view applicants button
  document.getElementById(`view-apl-btn-${pos.id}`).addEventListener('click', () => onNavigatePositionApplicants(pos));
}

async function handleAddPosition(userId, companyName) {
  const company = companyName;
  const industry = document.getElementById('pos-industry').value.trim();
  const position = document.getElementById('pos-position').value.trim();
  const positionLevel = document.getElementById('pos-position-level').value;


  const status = document.getElementById('pos-status').value;

  const salaryMin = parseInt(document.getElementById('pos-salary-min').value) || 0;
  const salaryMax = parseInt(document.getElementById('pos-salary-max').value) || 0;

  const notes = document.getElementById('pos-notes').value.trim();
  
  const { createPosition } = await import('../../services/positionApplicantServices.js');
  
  const result = await createPosition(userId, {
    company,
    industry,
    position,
    positionLevel,
    status,
    salaryMin,
    salaryMax,
    notes
  });
  
  if (result.success) {
    document.getElementById('add-pos-modal').style.display = 'none';
    document.getElementById('add-pos-form').reset();
    location.reload(); // reload to show new position
  } else {
    alert('Error adding position: ' + result.error);
  }
}

function updateStats(positions) {
  const stats = {
    total: positions.length,
    open: positions.filter(p => p.status === 'open').length,
    filled: positions.filter(p => p.status === 'filled').length,
    withdrawn: positions.filter(p => p.status === 'withdrawn').length
  };
  
  document.getElementById('stat-total').textContent = stats.total;
  document.getElementById('stat-open').textContent = stats.open;
  document.getElementById('stat-filled').textContent = stats.filled;
  document.getElementById('stat-withdrawn').textContent = stats.withdrawn;
  
  // create donut chart
  createDonutChart(stats);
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
  
  // create donut chart of statuses
  createHorizontalBarChart(stats, posId);
}


function createDonutChart(stats) {
  const ctx = document.getElementById('statusDonutChart');
  const chartId = "statusOverview";

  // destroy existing chart if it exists
  if (!window.statusChart) window.statusChart = {};

  if (window.statusChart[chartId]) {
    window.statusChart[chartId].destroy();
  }
  
  // donut chart creation
  window.statusChart[chartId] = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Open', 'Filled', 'Withdrawn'],
      datasets: [{
        data: [stats.open, stats.filled, stats.withdrawn],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',  // blue for open
          'rgba(34, 197, 94, 0.8)',   // green for filled
          'rgba(239, 68, 68, 0.8)'    // red for withdrawn
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(34, 197, 94)',
          'rgb(239, 68, 68)'
        ],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'none',
          pointStyle: 'circle',
          labels: {
            padding: 15,
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || '';
              const value = context.parsed || 0;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
              return `${label}: ${value} (${percentage}%)`;
            }
          }
        }
      },
      cutout: '60%'
    }
  });
}

// Create Horizontal Bar Chart of Applicant Status for a Position
function createHorizontalBarChart(stats, posId) {
  const ctx = document.getElementById(`applicantStatusBarChart-${posId}`);

  // destroy existing chart if it exists
  const chartId = `applicants-${posId}`;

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
          maxBarThickness: 20
        },
        {
          label: 'Screening',
          data: [stats.screening],
          backgroundColor: 'rgba(234, 179, 8, 0.8)',
          borderColor: 'rgb(234, 179, 8)',
          borderWidth: 1,
          maxBarThickness: 20
        },
        {
          label: 'Interview',
          data: [stats.interview],
          backgroundColor: 'rgba(168, 85, 247, 0.8)',
          borderColor: 'rgb(168, 85, 247)',
          borderWidth: 1,
          maxBarThickness: 20
        },
        {
          label: 'Offer',
          data: [stats.offer],
          backgroundColor: 'rgba(34, 197, 94, 0.8)',
          borderColor: 'rgb(34, 197, 94)',
          borderWidth: 1,
          maxBarThickness: 20
        },
        {
          label: 'Rejected',
          data: [stats.rejected],
          backgroundColor: 'rgba(239, 68, 68, 0.8)',
          borderColor: 'rgb(239, 68, 68)',
          borderWidth: 1,
          maxBarThickness: 20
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

//count applicant statuses for a position
function displayTopApplicants(applicants, posId, user) {
  const container = document.getElementById(`top-applicants-${posId}`);
  
  if (!applicants || applicants.length === 0) {
    container.innerHTML = '<p class="text-sm text-gray-500 italic">No applicants yet</p>';
    return;
  }

  const statusColors = {
    applied: 'bg-blue-100 text-blue-800',
    screening: 'bg-yellow-100 text-yellow-800',
    interview: 'bg-purple-100 text-purple-800',
    offer: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  };
  
  container.innerHTML = `
    <h4 class="text-sm font-semibold text-gray-700 mb-2">Top Applicants:</h4>
    <div class="space-y-2">
      ${applicants.map(applicant => `
        <div class="flex items-center justify-between p-2 bg-gray-50 rounded border border-gray-200">
          <div class="flex items-center gap-2 flex-1 min-w-0">
            <span class="flex-shrink-0 w-8 h-8 rounded-full bg-[--primary-color] text-white flex items-center justify-center font-bold text-sm">
              ${applicant.rank}
            </span>
            <span class="text-sm truncate">${applicant.name}</span>
          </div>
          <span class="px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${statusColors[applicant.status] || statusColors.applied}">
            ${applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
          </span>
        </div>
      `).join('')}
    </div>
  `;
}

function checkForOpenPos() {
  let openPos = null;
  try {
    openPos = sessionStorage.getItem('openPos'); // Get position ID from session storage (from clicking notifications from profile page)
  } catch (err) {
    console.warn('Could not read openPos from sessionStorage', err);
  }

  if (!openPos) {
    const params = new URLSearchParams(window.location.search);
    openPos = params.get('openPos');
  }
  if (!openPos) return; // If there are no positions to show, exit 

  const card = document.getElementById(`card-details-${openPos}`);
  const expand = document.getElementById(`expand-icon-${openPos}`);

  if (card && expand) {
    card.classList.remove('hidden');
    expand.style.transform = 'rotate(180deg)';
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Cleanup the session storage so the position does not reopen unnecessarily
    try { sessionStorage.removeItem('openPos'); } catch (err) { /* ignore */ }
  }
}