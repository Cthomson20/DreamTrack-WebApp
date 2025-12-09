/**
 * Job Seeker Dashboard Component
 *  - Displays job applications, stats, and charts for job seekers
 *  - Allows adding, updating, and deleting applications
 *  - Responsive design with mobile menu
 *  @module jobSeekerDashboard
 *  @author Christopher Thomson, Bentley Chai, Rainbow Peng
 *  @version 1.0.0
 */
import { getUserApplications, updateApplicationStatus, deleteApplication } from '../../services/applicationServices.js';
import Chart from 'chart.js/auto';


export function createJobSeekerDashboard(user) {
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
        <div class="flex flex-col lg:flex-row gap-4">
        <!-- donut chart -->
          <div class="bg-white p-6 rounded-lg shadow mb-4 lg:mb-8 lg:w-3/5">
            <h2 class="text-xl font-bold mb-4">Application Status Overview</h2>
            <div class="flex justify-center items-center" style="max-width: 400px; margin: 0 auto;">
              <canvas id="statusDonutChart"></canvas>
            </div>
          </div>

          <!-- stats cards -->
          <div class="grid grid-cols-3 gap-2 md:gap-4 mb-8 lg:w-2/5">
            <div class="flex flex-col justify-center items-center bg-white p-3 md:p-6 rounded-lg shadow">
              <p class="text-xs md:text-base">Total</p>
              <p id="stat-total" class="text-xl md:text-3xl font-bold text-gray-800 mt-1">0</p>
            </div>
            <div class="flex flex-col justify-center items-center bg-white p-3 md:p-6 rounded-lg shadow">
              <p class="text-xs md:text-base">Applied</p>
              <p id="stat-applied" class="text-xl md:text-3xl font-bold text-blue-600 mt-1">0</p>
            </div>
            <div class="flex flex-col justify-center items-center bg-white p-3 md:p-6 rounded-lg shadow">
              <p class="text-xs md:text-base">Screening</p>
              <p id="stat-screening" class="text-xl md:text-3xl font-bold text-yellow-600 mt-1">0</p>
            </div>
            <div class="flex flex-col justify-center items-center bg-white p-3 md:p-6 rounded-lg shadow">
              <p class="text-xs md:text-base">Interview</p>
              <p id="stat-interview" class="text-xl md:text-3xl font-bold text-purple-600 mt-1">0</p>
            </div>
            <div class="flex flex-col justify-center items-center bg-white p-3 md:p-6 rounded-lg shadow">
              <p class="text-xs md:text-base">Offers</p>
              <p id="stat-offer" class="text-xl md:text-3xl font-bold text-green-600 mt-1">0</p>
            </div>
            <div class="flex flex-col justify-center items-center bg-white p-3 md:p-6 rounded-lg shadow">
              <p class="text-xs md:text-base">Rejected</p>
              <p id="stat-rejected" class="text-xl md:text-3xl font-bold text-red-600 mt-1">0</p>
            </div>
          </div>
        </div>

        <!-- add application button and filters -->
        <div class="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 class="text-2xl font-bold text">My Applications</h2>
          <div class="flex flex-wrap gap-2 relative">

            <!-- filter dropdown button -->
            <button id="dropdownDefaultButton" class=" bg-white border border-gray-300 hover:bg-gray-50 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center" type="button">
              <span id="filter-label">All Applications</span>
              <svg class="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 4 4 4-4"/>
              </svg>
            </button>
            
            <!-- filter dropdown menu -->
            <div id="dropdown-filter" class="z-10 hidden absolute bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44">
              <ul class="py-2 text-sm" aria-labelledby="dropdownDefaultButton">
                <li>
                  <a href="#" data-status="" class="block px-4 py-2 hover:bg-gray-100">All Applications</a>
                </li>
                <li>
                  <a href="#" data-status="applied" class="block px-4 py-2 hover:bg-gray-100">Applied</a>
                </li>
                <li>
                  <a href="#" data-status="screening" class="block px-4 py-2 hover:bg-gray-100">Screening</a>
                </li>
                <li>
                  <a href="#" data-status="interview" class="block px-4 py-2 hover:bg-gray-100">Interview</a>
                </li>
                <li>
                  <a href="#" data-status="offer" class="block px-4 py-2 hover:bg-gray-100">Offer</a>
                </li>
                <li>
                  <a href="#" data-status="rejected" class="block px-4 py-2 hover:bg-gray-100">Rejected</a>
                </li>
              </ul>
            </div>
            
            <button 
              id="add-app-btn"
              class="bg-[--primary-color] text-white px-5 py-2.5 rounded-lg hover:bg-[--primary-color-hover] transition-colors text-sm"
            >
              + Add Application
            </button>
          </div>
        </div>

        <!-- applications list -->
        <div id="applications-container" class="space-y-4">
          <div class="text-center py-12 ">
            Loading applications...
          </div>
        </div>
      </main>

      <!-- add application modal -->
      <div id="add-modal" style="display: none;" class="fixed inset-0 bg-black bg-opacity-50 items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <h3 class="text-2xl font-bold mb-6">Add New Application</h3>
          <form id="add-app-form" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- company name -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Company Name *
                </label>
                <input type="text" id="app-company" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- industry -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Industry
                </label>
                <input type="text" id="app-industry" placeholder="e.g., Technology, Finance"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- position -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Position Title *
                </label>
                <input type="text" id="app-position" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- position level -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Position Level *
                </label>
                <select id="app-position-level" required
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

              <!-- location -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Location *
                </label>
                <input type="text" id="app-location" required placeholder="e.g., Calgary, AB"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- platform used -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Platform Used *
                </label>
                <select id="app-platform" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Select platform</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="indeed">Indeed</option>
                  <option value="company-website">Company Website</option>
                  <option value="glassdoor">Glassdoor</option>
                  <option value="referral">Referral</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <!-- status -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Current Status *
                </label>
                <select id="app-status" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="applied">Applied</option>
                  <option value="screening">Screening</option>
                  <option id="modal-interview-status" value="interview">Interview</option>
                  <option value="offer">Offer</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <!-- interview date -->
              <div id="modal-interview-date" class="hidden">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Interview Date
                </label>
                <input type="date" id="interview-date" min=${new Date().toISOString().split('T')[0]} 
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- connections -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Connections/Referrals
                </label>
                <input type="text" id="app-connections" placeholder="e.g., John Doe (LinkedIn)"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- salary min -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Minimum Salary ($)
                </label>
                <input type="number" id="app-salary-min" min="0" placeholder="50000"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>

              <!-- salary max -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Maximum Salary ($)
                </label>
                <input type="number" id="app-salary-max" min="0" placeholder="70000"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>
            </div>

            <!-- latest word (full width) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Latest Word / Update
              </label>
              <input type="text" id="app-latest-word" placeholder="e.g., Waiting for HR to respond"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            </div>

            <!-- notes (full width) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Notes
              </label>
              <textarea id="app-notes" rows="3" placeholder="Additional notes about this application..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
            </div>

            <!-- buttons -->
            <div class="flex gap-2 pt-4">
              <button type="submit"
                class="flex-1 bg-[--primary-color] text-white py-2 rounded-md hover:bg-[--primary-color-hover] font-medium transition-colors">
                Add Application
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

export async function initJobSeekerDashboard(user, onLogout, onNavigateHome, onNavigateProfile) {
  let allApplications = [];
  
  // load applications
  await loadApplications(user.uid);
  
  // add application button
  document.getElementById('add-app-btn').addEventListener('click', () => {
    document.getElementById('add-modal').style.display = 'flex';
  });
  
  // cancel modal
  document.getElementById('cancel-modal').addEventListener('click', () => {
    document.getElementById('add-modal').style.display = 'none';
    document.getElementById('modal-interview-date').classList.add("hidden");
    document.getElementById('add-app-form').reset();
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
  
  // filter applications
  const filterLinks = dropdown.querySelectorAll('a[data-status]');
  filterLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const status = link.getAttribute('data-status');
      filterLabel.textContent = link.textContent;
      dropdown.classList.add('hidden');
      filterApplications(allApplications, status);
    });
  });
  
  // submit form
  document.getElementById('add-app-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleAddApplication(user.uid);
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
  
  async function loadApplications(userId) {
    const container = document.getElementById('applications-container');
    const notificationContainer = document.getElementById("notifications-list");
    const mobileNotificationContainer = document.getElementById("mobile-notifications-list");
    const result = await getUserApplications(userId);
    
    if (result.success && result.applications.length > 0) {
      allApplications = result.applications;
      
      // update stats
      updateStats(result.applications);
      
      // display applications
      displayApplications(result.applications);

      getNotifications(result.applications);
      
      // If a notification requested that a specific application be opened, handle it
      checkForOpenApp(); // This will run when the dashboard is loaded, so when navigating back from profile page notification click, this will run.
    } else {
      container.innerHTML = `
        <div class="text-center py-12 ">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p class="text-lg font-medium mt-4 mb-2">No applications yet</p>
          <p class="text-sm">Click "Add Application" to get started tracking your job search!</p>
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

  function checkForOpenApp() {
    let openApp = null;
    try {
      openApp = sessionStorage.getItem('openApp'); // Get application ID from session storage (from clicking notifications from profile page)
    } catch (err) {
      console.warn('Could not read openApp from sessionStorage', err);
    }

    if (!openApp) { 
      const params = new URLSearchParams(window.location.search);
      openApp = params.get("openApp");
    }
    if (!openApp) return; // If there are no applications to show, exit 

    const card = document.getElementById(`card-details-${openApp}`);
    const expand = document.getElementById(`expand-icon-${openApp}`);

    if (card && expand) {
      card.classList.remove("hidden");
      expand.style.transform = "rotate(180deg)";
      card.scrollIntoView({ behavior: "smooth", block: "start" });

      // Cleanup the session storage so the application does not reopen unnecessarily
      try { sessionStorage.removeItem('openApp'); } catch (err) { console.warn('Error removing app from session storage', err) }
    }
  }

  function displayApplications(applications) {
    const container = document.getElementById('applications-container');
    container.innerHTML = applications.map(app => createApplicationCard(app)).join('');
    
    // add event listeners
    applications.forEach(app => {
      attachCardListeners(app, user.uid);
    });
  }
  
  function filterApplications(applications, status) {
    if (!status) {
      displayApplications(applications);
    } else {
      const filtered = applications.filter(app => app.status === status);
      displayApplications(filtered);
    }
  }

  function getNotifications(applications) {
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
      displayNotifications(sorted);
    }
  }

  function displayNotifications(applications) {
    //get desktop and mobile notifications lists
    const container = document.getElementById("notifications-list");
    const mobileContainer = document.getElementById("mobile-notifications-list")

    //create notification cards for mobile and desktop
    container.innerHTML = applications.map(app => createNotificationCard(app, "desktop")).join('');
    mobileContainer.innerHTML = applications.map(app => createNotificationCard(app, "mobile")).join('');

    //attach listeners to clicks on notifications
    applications.forEach(app => {
      attachNotificationListeners(app.id, "desktop");
      attachNotificationListeners(app.id, "mobile");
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
    container.insertAdjacentHTML('beforeend', '<li id="show-notifications" class="text-center block px-4 py-2 hover:bg-sky-300 hover:rounded-b-lg cursor-pointer">Show All Upcoming Interviews</li>');
    const showNotificationbtn = document.getElementById('show-notifications');
    mobileContainer.insertAdjacentHTML('beforeend', '<div id="mobile-show-notifications" class="text-center block px-4 py-2 hover:bg-blue-500 hover:rounded-b-lg cursor-pointer">Show all Upcoming Interviews</div>');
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

  // status selection - remove visibility of interview date when selecting non-interview status
  const modalStatusDropdown = document.getElementById('app-status')
  const modalStatusOptions = modalStatusDropdown.querySelectorAll('option:not(#modal-interview-status)');
  const interviewDateContainer = document.getElementById("modal-interview-date");
  modalStatusOptions.forEach(option => {
    option.addEventListener('click', () => {
      var interviewDateInput = document.getElementById("interview-date");
      interviewDateInput.value = interviewDateInput.defaultValue;
      interviewDateContainer.classList.add("hidden");
      
    });
  });

  // interview status - show interview date input
  const modalInterviewStatus = document.getElementById('modal-interview-status');
  modalInterviewStatus.addEventListener('click', () => {
    interviewDateContainer.classList.remove("hidden");
  })

}

function createNotificationCard(app, format) {
  return `
  <a href=#card-header-${app.id}>
    <div id=${format}notification-${app.id} class="hidden px-4 py-2 hover:bg-sky-300 hover:rounded-t-lg cursor-pointer">
      <h3 id=ntf-${app.id}-compName class="text-lg font-bold truncate">${app.company}</h3>
      <p id=ntf-${app.id}-position class="text-sm truncate">${app.position}</p>
      <p id=ntf-${app.id}-interviewDate class="text-right text-sm truncate">${new Date(app.interviewDate+"T00:00:00").toLocaleDateString("en-CA", {weekday: "long", month: "long",day: "numeric"})}</p>
    </div>
  </a>
  `
}

let currentlyExpandedAppId = null; // Keep track of the currently expanded card
function attachNotificationListeners(appId, format) {
  const notificationDropdown = document.getElementById('notifications-list');
  const notificationCard = document.getElementById(`${format}notification-${appId}`);
  const mainDetails = document.getElementById(`card-details-${appId}`);
  const mainExpandIcon = document.getElementById(`expand-icon-${appId}`);

  notificationCard.addEventListener('click', () => {
    notificationDropdown.classList.add('hidden'); // Close notifications panel

    // If a different card is expanded, collapse it first
    if (currentlyExpandedAppId && currentlyExpandedAppId !== appId) {
      const prevDetails = document.getElementById(`card-details-${currentlyExpandedAppId}`);
      const prevIcon = document.getElementById(`expand-icon-${currentlyExpandedAppId}`);
      if (prevDetails && prevIcon) {
        prevDetails.classList.add('hidden');
        prevIcon.style.transform = 'rotate(0deg)';
      }
    }

    // Expand this card if it's not already expanded (if the user clicks on the same notification again, the application stays expanded)
    mainDetails.classList.remove('hidden');
    mainExpandIcon.style.transform = 'rotate(180deg)';
    currentlyExpandedAppId = appId; // update the expanded card
  });
}

function createApplicationCard(app) {
  const statusColors = {
    applied: 'bg-blue-100 text-blue-800',
    screening: 'bg-yellow-100 text-yellow-800',
    interview: 'bg-purple-100 text-purple-800',
    offer: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  };
  
  const dateApplied = app.dateApplied?.toDate?.() || new Date();
  const daysAgo = Math.floor((new Date() - dateApplied) / (1000 * 60 * 60 * 24));
  
  // format salary range
  const salaryRange = (app.salaryMin && app.salaryMax) 
    ? `$${app.salaryMin.toLocaleString()} - $${app.salaryMax.toLocaleString()}`
    : (app.salaryMin ? `$${app.salaryMin.toLocaleString()}+` : 'Not specified');
  
  return `
    <div class="bg-white rounded-lg shadow border border-gray-200 overflow-hidden">
      <!-- Collapsed View - Always Visible -->
      <div class="p-4 cursor-pointer hover:bg-gray-50 transition-colors" id="card-header-${app.id}">
        <div class="flex justify-between items-start gap-3">
          <div class="flex-1 min-w-0">
            <h3 class="text-lg font-bold truncate">${app.company}</h3>
            <p class="text-sm truncate">${app.position}</p>
            <div class="flex items-center gap-2 mt-2 text-xs ">
              ${app.location ? `
                <span class="flex items-center gap-1">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  ${app.location}
                </span>
              ` : ''}
              <span>•</span>
              <span>${daysAgo}d ago</span>
            </div>
          </div>
          <div class="flex flex-col items-end gap-2">
            <span class="px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusColors[app.status] || statusColors.applied}">
              ${app.status.charAt(0).toUpperCase() + app.status.slice(1)}
            </span>
            <svg id="expand-icon-${app.id}" class="w-5 h-5 text-gray-400 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
      
      <!-- expanded view - hidden by default -->
      <div id="card-details-${app.id}" class="hidden border-t border-gray-200">
        <div class="p-4 space-y-4">
          <!-- additional info -->
          <div class="grid grid-cols-1 gap-3 text-sm">
            ${app.industry ? `
              <div class="flex items-start gap-2 text-gray-600">
                <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <div class="flex-1">
                  <span class="font-medium text-gray-700">Industry:</span> ${app.industry}
                </div>
              </div>
            ` : ''}
            
            ${app.positionLevel ? `
              <div class="flex items-start gap-2 text-gray-600">
                <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <div class="flex-1">
                  <span class="font-medium text-gray-700">Level:</span> ${app.positionLevel}
                </div>
              </div>
            ` : ''}
            
            <div class="flex items-start gap-2 text-gray-600">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div class="flex-1">
                <span class="font-medium text-gray-700">Salary:</span> ${salaryRange}
              </div>
            </div>
            
            ${app.platformUsed ? `
              <div class="flex items-start gap-2 text-gray-600">
                <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <div class="flex-1">
                  <span class="font-medium text-gray-700">Platform:</span> ${app.platformUsed}
                </div>
              </div>
            ` : ''}
            
            ${app.connections && app.connections !== 'None' ? `
              <div class="flex items-start gap-2 text-gray-600">
                <svg class="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <div class="flex-1">
                  <span class="font-medium text-gray-700">Connection:</span> ${app.connections}
                </div>
              </div>
            ` : ''}
          </div>
          
          <!-- latest word -->
          ${app.latestWord ? `
            <div class="p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
              <p class="text-xs font-medium text-blue-900">Latest Update:</p>
              <p class="text-sm text-blue-800 mt-1">${app.latestWord}</p>
            </div>
          ` : ''}
          
          <!-- notes -->
          ${app.notes ? `
            <div class="p-3 bg-gray-50 rounded">
              <p class="text-xs font-medium text-gray-700 mb-1">Notes:</p>
              <p class="text-sm text-gray-600">${app.notes}</p>
            </div>
          ` : ''}
          
          <!-- actions -->
          <div class="flex flex-col sm:flex-row gap-3 pt-3 border-t border-gray-200">
            <div class="flex-1 relative">
              
              <!-- update status menu -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Update Status
                </label>
                <select id="update-status-${app.id}" required
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white hover:bg-gray-50 text-gray-700">
                  <option value="applied">Applied</option>
                  <option value="screening">Screening</option>
                  <option id="app-card-interview-${app.id}" value="interview">Interview</option>
                  <option value="offer">Offer</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <!-- new interview date -->
              <div id="new-interview-date-div-${app.id}" class="hidden pt-2">
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Interview Date
                </label>
                <input type="date" id="new-interview-date-${app.id}" value=${app.interviewDate} min=${new Date().toISOString().split('T')[0]} 
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
              </div>
              
            </div>
            <div class="flex items-end">
              <button id="submit-${app.id}" class="w-full sm:w-auto bg-blue-500 text-white hover:bg-blue-300 px-4 py-2 rounded text-sm font-medium flex items-center justify-center gap-2 transition-colors">
                Submit
              </button>
            </div>
            <div class="flex items-end">
              <button id="delete-${app.id}" class="w-full sm:w-auto bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded text-sm font-medium flex items-center justify-center gap-2 transition-colors">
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

// application cards
function attachCardListeners(app, userId) {
  // expand/collapse card
  const header = document.getElementById(`card-header-${app.id}`);
  const details = document.getElementById(`card-details-${app.id}`);
  const expandIcon = document.getElementById(`expand-icon-${app.id}`);
  
  header.addEventListener('click', () => {
    const isExpanded = !details.classList.contains('hidden');
    
    if (isExpanded) {
      // collapse
      details.classList.add('hidden');
      expandIcon.style.transform = 'rotate(0deg)';
    } else {
      // expand
      details.classList.remove('hidden');
      expandIcon.style.transform = 'rotate(180deg)';
    }
  });
  
/*
  // status dropdown toggle
  const statusButton = document.getElementById(`dropdownStatusButton-${appId}`);
  const statusDropdown = document.getElementById(`dropdown-update-status-${appId}`);
  const statusLabel = document.getElementById(`status-label-${appId}`);
  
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
*/

  // status selection
//  const statusOptions = statusDropdown.querySelectorAll('a[data-status]:not([data-status="interview"])');
 
  // status selection - remove visibility of interview date when selecting non-interview status
  const cardStatusDropdown = document.getElementById(`update-status-${app.id}`)

  const CurrentCardStatusOption = cardStatusDropdown.querySelector(`option[value="${app.status}"]`);
  CurrentCardStatusOption.selected = true;

  const cardStatusOptions = cardStatusDropdown.querySelectorAll(`option:not(#app-card-interview-${app.id})`);
  const cardinterviewDateContainer = document.getElementById(`new-interview-date-div-${app.id}`);
  cardStatusOptions.forEach(option => {
    option.addEventListener('click', () => {
      var cardinterviewDateInput = document.getElementById(`new-interview-date-${app.id}`);
      cardinterviewDateInput.value = cardinterviewDateInput.defaultValue;
      cardinterviewDateContainer.classList.add("hidden");
      
    });
  });

  // interview status - show interview date input
  const cardInterviewStatus = document.getElementById(`app-card-interview-${app.id}`);
  cardInterviewStatus.addEventListener('click', () => {
    cardinterviewDateContainer.classList.remove("hidden");
  })

  if (app.status === 'interview') {
    cardinterviewDateContainer.classList.remove("hidden");
  }

  // update card status submit button event
  const statusCardSubmit = document.getElementById(`submit-${app.id}`)  
  statusCardSubmit.addEventListener('click', async (e) => {
    e.preventDefault();

    const newStatus = document.getElementById(`update-status-${app.id}`).value;
    const newInterviewDate = document.getElementById(`new-interview-date-${app.id}`).value;
    
    const result = await updateApplicationStatus(app.id, newStatus, newInterviewDate);
    if (result.success) {
      location.reload(); // reload to refresh stats
    }
  });
  
  
  // delete application
  document.getElementById(`delete-${app.id}`).addEventListener('click', async () => {
    if (confirm('Are you sure you want to delete this application? This cannot be undone.')) {
      const result = await deleteApplication(app.id);
      if (result.success) {
        location.reload(); // reload to refresh list
      }
    }
  });
}

async function handleAddApplication(userId) {
  const company = document.getElementById('app-company').value.trim();
  const industry = document.getElementById('app-industry').value.trim();
  const position = document.getElementById('app-position').value.trim();
  const positionLevel = document.getElementById('app-position-level').value;
  const location = document.getElementById('app-location').value.trim();
  const platform = document.getElementById('app-platform').value;
  const status = document.getElementById('app-status').value;
  const interviewDate = document.getElementById('interview-date').value;
  const connections = document.getElementById('app-connections').value.trim();
  const salaryMin = parseInt(document.getElementById('app-salary-min').value) || 0;
  const salaryMax = parseInt(document.getElementById('app-salary-max').value) || 0;
  const latestWord = document.getElementById('app-latest-word').value.trim();
  const notes = document.getElementById('app-notes').value.trim();
  
  const { createApplication } = await import('../../services/applicationServices.js');
  
  const result = await createApplication(userId, {
    company,
    industry,
    position: position,
    positionLevel,
    location,
    platformUsed: platform,
    status,
    interviewDate,
    connections,
    salaryMin,
    salaryMax,
    latestWord,
    notes
  });
  
  if (result.success) {
    document.getElementById('add-modal').style.display = 'none';
    document.getElementById('add-app-form').reset();
    window.location.reload(); // reload to show new application
  } else {
    alert('Error adding application: ' + result.error);
  }
}

function updateStats(applications) {
  const stats = {
    total: applications.length,
    applied: applications.filter(a => a.status === 'applied').length,
    screening: applications.filter(a => a.status === 'screening').length,
    interview: applications.filter(a => a.status === 'interview').length,
    offer: applications.filter(a => a.status === 'offer').length,
    rejected: applications.filter(a => a.status === 'rejected').length
  };
  
  document.getElementById('stat-total').textContent = stats.total;
  document.getElementById('stat-applied').textContent = stats.applied;
  document.getElementById('stat-screening').textContent = stats.screening;
  document.getElementById('stat-interview').textContent = stats.interview;
  document.getElementById('stat-offer').textContent = stats.offer;
  document.getElementById('stat-rejected').textContent = stats.rejected;
  
  // create donut chart
  createDonutChart(stats);
}

function createDonutChart(stats) {
  const ctx = document.getElementById('statusDonutChart');
  
  // destroy existing chart if it exists
  if (window.statusChart) {
    window.statusChart.destroy();
  }
  
  // donut chart creation
  window.statusChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Applied', 'Screening', 'Interview', 'Offer', 'Rejected'],
      datasets: [{
        data: [stats.applied, stats.screening, stats.interview, stats.offer, stats.rejected],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',  // blue for applied
          'rgba(234, 179, 8, 0.8)',   // yellow for screening
          'rgba(168, 85, 247, 0.8)',  // purple for interview
          'rgba(34, 197, 94, 0.8)',   // green for offer
          'rgba(239, 68, 68, 0.8)'    // red for rejected
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(234, 179, 8)',
          'rgb(168, 85, 247)',
          'rgb(34, 197, 94)',
          'rgb(239, 68, 68)'
        ],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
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