/**
 * Main Application Entry Point
 * - Manages application routing and navigation
 * - Handles authentication state changes and role-based access
 * - Coordinates page rendering for all user roles (job seeker, employer, admin)
 * - Implements view switching and state management
 * - Initializes Firebase authentication listener
 * - Provides centralized logout and navigation control
 * @module main
 * @author Christopher Thomson, Bentley Chai, Fairooz Haque, Rainbow Peng, Elda Britu
 * @version 1.0.0
 */

import './style.css';
import { getCurrentUser, onAuthChange, logout } from './services/authServices';
import { createLoginForm, initLoginForm } from './components/auth-components/login.js';
import { createRegisterForm, initRegisterForm } from './components/auth-components/register.js';
import { createJobSeekerDashboard, initJobSeekerDashboard } from './components/jobseeker/jobSeekerDashboard.js';
import { createEmployerDashboard, initEmployerDashboard} from './components/employer/employerDashboard.js'
import { createJobSeekerProfile, initJobseekerProfile } from './components/jobseeker/jobSeekerProfile.js';
import { createEmployerProfile, initEmployerProfile } from './components/employer/employerProfile.js';
import { createAdminUsersPage, initAdminUsersPage, handleUserDetails } from './components/admin/adminUsersPage.js';
import { createAdminUserStatsPage, initAdminUserStatsPage } from './components/admin/adminUserStatsPage.js';
import { createAdminProfilePage, initAdminProfilePage } from './components/admin/adminProfilePage.js';
import { createPositionApplicantsPage, initPositionApplicantsPage } from './components/employer/employerPositionApplicants.js';
import { createSitewideSettings, initSitewideSettings } from './components/admin/sitewideSettings.js';

// temporarily put this here since we don't have an admin dashboard yet
import { createUserInformation, initUserInformation } from './components/admin/adminViewUserInfo.js';

const app = document.querySelector('#app');

// Preview banner helper
function removePreviewBanner() {
  const existing = document.getElementById('preview-banner');
  if (existing) existing.remove();
}

function renderPreviewBanner() {
  // don't show banner if no logged-in user or if on login screen
  const savedPage = getSavedPage();
  const isOnLoginHash = location.hash === '#login' || location.hash === '';
  if (!currentUser || savedPage === 'login' || isOnLoginHash) {
    removePreviewBanner();
    return;
  }

  removePreviewBanner();

  let preview = window.__SITE_PREVIEW__;
  if (!preview) {
    const raw = localStorage.getItem('sitePreview');
    if (raw) {
      try { preview = JSON.parse(raw); window.__SITE_PREVIEW__ = preview; } catch (e) { preview = null; }
    }
  }
  if (!preview || !preview.role) return;

  // create banner element
  const banner = document.createElement('div');
  banner.id = 'preview-banner';
  banner.className = 'w-full bg-yellow-100 border-b border-yellow-300 text-yellow-900 p-3 flex items-center justify-between gap-3';
  banner.innerHTML = `
    <div class="flex items-center gap-3">
      <strong class="ml-2">Previewing as ${escapeHtml(preview.role)}</strong>
      <span class="text-sm text-gray-700"> — This is a client-side preview only. Visitors are not affected.</span>
    </div>
    <div class="flex items-center gap-2">
      <button id="exit-preview-btn" class="px-3 py-1 rounded border text-sm">Exit preview</button>
    </div>
  `;

  if (app && app.firstChild) {
    app.insertBefore(banner, app.firstChild);
  } else if (app) {
    app.appendChild(banner);
  }

  if (app && app.firstChild) app.insertBefore(banner, app.firstChild);
  else if (app) app.appendChild(banner);

  document.getElementById('exit-preview-btn').addEventListener('click', () => {
    delete window.__SITE_PREVIEW__;
    try { localStorage.removeItem('sitePreview'); } catch(e){}
    window.dispatchEvent(new CustomEvent('site-preview-reset'));
  });

  // exit preview handler
  const exitBtn = document.getElementById('exit-preview-btn');
  exitBtn.addEventListener('click', () => {
    delete window.__SITE_PREVIEW__;
    try { localStorage.removeItem('sitePreview'); } catch (e) { /* ignore */ }
    // notify app
    window.dispatchEvent(new CustomEvent('site-preview-reset'));
    removePreviewBanner();

    // re-render to actual role
    if (currentUser) {
      if (currentUser.role === 'admin') {
        showAdminUsersPage(currentUser, false);
      } else if (currentUser.role === 'employer') {
        showDashboard(currentUser, false);
      } else {
        showDashboard(currentUser, false);
      }
    } else {
      showLogin(false);
    }
  });
}

// small escape util for banner text safety
function escapeHtml(s='') {
  return String(s).replaceAll && String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;') || s;
}

// global state
let currentUser = null;
let isInitialLoad = true;
let currentPage = 'dashboard'; // track current page
let currentPosition = null; // track current position for applicants page

// save current page to localStorage
function saveCurrentPage(page) {
  currentPage = page;
  localStorage.setItem('currentPage', page);
}

// get saved page from localStorage
function getSavedPage() {
  return localStorage.getItem('currentPage') || 'dashboard';
}

// show loading screen
function showLoading() {
  app.innerHTML = `
    <div class="min-h-screen bg-gray-100 flex items-center justify-center">
      <div class="text-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p class="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  `;
}

// Preview persistence helpers
function restorePersistedPreview() {
  try {
    const raw = localStorage.getItem('sitePreview');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.role) {
      window.__SITE_PREVIEW__ = parsed;
      return parsed;
    }
  } catch (e) {
    console.warn('Failed to restore site preview:', e);
  }
  return null;
}

// initialize app
async function init() {
  // verify app element exists
  if (!app) {
    console.error('App element not found!');
    return;
  }
  
  // show loading screen initially
  showLoading();

  // init preview
  restorePersistedPreview();
  
  // listen for browser back/forward button
  window.addEventListener('popstate', (event) => {
    if (event.state) {
      const { page } = event.state;
      
      // if user is logged in and trying to go back to login/register, confirm
      if (currentUser && (page === 'login' || page === 'register')) {
        const confirmLogout = confirm('Going back will log you out. Do you want to continue?');
        if (confirmLogout) {
          logout();
          if (page === 'login') {
            showLogin(false);
          } else {
            showRegister(false);
          }
        } else {
          // stay on current page, replace state to prevent back button loop
          history.go(1); // move forward to cancel the back action
        }
      } else if (currentUser) {
        // normal navigation while logged in
        if (page === 'dashboard') {
          showDashboard(currentUser, false);
        } else if (page === 'profile') {
          showProfile(currentUser, false);
        } else if (page === 'position-applicants' && event.state.position) {
          showPositionApplicants(currentUser, event.state.position, false);
        } else if (page === 'admin-users') {
          showAdminUsersPage(currentUser, false);
        } else if (page === 'admin-user-stats') {
          showUserStats(currentUser, false);
        } else if (page === 'admin-site-controls') {
          showSiteControls(currentUser, false);
        } else if (page === 'admin-profile') {
          showAdminProfilePage(currentUser, false);
        }
      } else {
        // not logged in, allow normal navigation
        if (page === 'login') {
          showLogin(false);
        } else if (page === 'register') {
          showRegister(false);
        }
      }
    }
  });


  // Admin preview handling
  window.addEventListener('site-preview-changed', (e) => {
    const preview = e.detail;
    if (!preview) return;

    // If no currentUser we just show the banner (it will be inserted by renderPreviewBanner)
    if (!currentUser) {
      renderPreviewBanner();
      return;
    }

    // render the dashboard/profile as the preview role
    const previewUser = { ...currentUser, role: preview.role };

    // follow the navigation/page logic similar to onAuthChange
    const page = getSavedPage();
    if (page === 'profile') {
      showProfile(previewUser, false);
    } else if (page === 'position-applicants') {
      // if we had a saved position, try to show it
      const savedPosition = localStorage.getItem('currentPosition');
      if (savedPosition) {
        try {
          const position = JSON.parse(savedPosition);
          showPositionApplicants(previewUser, position, false);
        } catch (err) {
          showDashboard(previewUser, false);
        }
      } else {
        showDashboard(previewUser, false);
      }
    } else {
      // default show dashboard for preview role
      showDashboard(previewUser, false);
    }

    // show the banner
    renderPreviewBanner();
  });

  window.addEventListener('site-preview-reset', () => {
    // Clear banner (renderPreviewBanner removed it already)
    removePreviewBanner();

    // Re-render for the real user role
    if (currentUser) {
      if (currentUser.role === 'admin') {
        const savedPage = getSavedPage();
        if (savedPage === 'admin-user-stats') {
          showUserStats(currentUser, false);
        } else if (savedPage === 'admin-site-controls') {
          showSiteControls(currentUser, false);
        } else if (savedPage === 'admin-profile' || savedPage === 'profile') {
          showProfile(currentUser, false);
        } else {
          showAdminUsersPage(currentUser, false);
        }
      } else {
        const savedPage = getSavedPage();
        if (savedPage === 'profile') {
          showProfile(currentUser, false);
        } else {
          showDashboard(currentUser, false);
        }
      }
    } else {
      showLogin(false);
    }
  });

  // listen for auth changes (this will handle initial load too)
  onAuthChange(async (user) => {
    console.log('Auth state changed:', user ? `User logged in: ${user.email}` : 'No user');
    currentUser = user;

    // ensure user.role exists (fallback)
    if (user && !user.role) {
      try {
        const tokenResult = await user.getIdTokenResult();
        user.role = tokenResult?.claims?.role || 'jobseeker';
      } catch (e) {
        console.warn('Could not get token claims, defaulting role to jobseeker');
        user.role = 'jobseeker';
      }
    }

    // if a persisted preview exists, use it to override the role for rendering only
    const preview = window.__SITE_PREVIEW__ || null;
    const displayUser = (user && preview && preview.role) ? { ...user, role: preview.role } : user;

    if (displayUser) {
      // Decide where to go based on effective role (preview if applied)
      if (displayUser.role === 'admin') {
        const savedPage = getSavedPage();
        if (savedPage === 'admin-user-stats') {
          showUserStats(displayUser, false);
        } else if (savedPage === 'admin-site-controls') {
          showSiteControls(displayUser, false);
        } else if (savedPage === 'admin-profile' || savedPage === 'profile') {
          showProfile(displayUser, false);
        } else {
          showAdminUsersPage(displayUser, false);
        }
      } else if (displayUser.role === 'employer') {
        const savedPage = getSavedPage();
        if (savedPage === 'profile') {
          showProfile(displayUser, false);
        } else if (savedPage === 'position-applicants') {
          const savedPosition = localStorage.getItem('currentPosition');
          if (savedPosition) {
            try {
              const position = JSON.parse(savedPosition);
              showPositionApplicants(displayUser, position, false);
            } catch (e) {
              console.error('Failed to parse saved position:', e);
              showDashboard(displayUser, false);
            }
          } else {
            showDashboard(displayUser, false);
          }
        } else {
          showDashboard(displayUser, false);
        }
      } else {
        const savedPage = getSavedPage();
        if (savedPage === 'profile') {
          showProfile(displayUser, false);
        } else {
          showDashboard(displayUser, false);
        }
      }
    } else {
      // No user, show login page
      showLogin(false);
    }
    isInitialLoad = false;

    // If a preview is active, render the banner (see helper below)
    if (window.__SITE_PREVIEW__ && window.__SITE_PREVIEW__.role) {
      renderPreviewBanner();
    } else {
      removePreviewBanner();
    }
  });
}


// show login page
function showLogin(pushState = true) {
  if (pushState) {
    history.pushState({ page: 'login' }, '', '#login');
  }
  
  app.innerHTML = createLoginForm();
  initLoginForm(
    (user) => {
      // navigation handled by onAuthChange
    },
    () => {
      showRegister();
    }
  );
}

// show register page
function showRegister(pushState = true) {
  if (pushState) {
    history.pushState({ page: 'register' }, '', '#register');
  }
  app.innerHTML = createRegisterForm();
  initRegisterForm(
    (user) => {
      // navigation handled by onAuthChange
    },
    () => {
      showLogin();
    }
  );
}

// show dashboard based on role
function showDashboard(user, pushState = true) {
  saveCurrentPage('dashboard');
  
  if (pushState) {
    history.pushState({ page: 'dashboard' }, '', '#dashboard');
  }
  
  if (user.role === 'jobseeker') {
    app.innerHTML = createJobSeekerDashboard(user);
    initJobSeekerDashboard(user, async () => {
      await logout();
    }, () => {
      showDashboard(user); // navigate home to dashboard
    }, () => {
      showProfile(user); // navigate to profile
    });
  } else if (user.role === 'admin') {
    showAdminUsersPage(user);  
  } else if (user.role === 'employer') {
    app.innerHTML = createEmployerDashboard(user);
    initEmployerDashboard(user, async () => {
      await logout();
    }, () => {
      showDashboard(user);
    }, () => {
      showProfile(user);
    }, (position) => {
      showPositionApplicants(user, position);
    });
  } else {
    // placeholder for other roles
    app.innerHTML = `
      <div class="min-h-screen bg-gray-100 p-8">
        <h1 class="text-2xl font-bold">Dashboard</h1>
        <p class="text-gray-600 mt-4">Coming soon...</p>
        <button id="test-user" class="mt-4 bg-red-600 text-white px-4 py-2 rounded">
          testUser
        </button>
        <button id="logout-btn" class="mt-4 bg-red-600 text-white px-4 py-2 rounded">
          Logout
        </button>
      </div>
    `;
    // add event listener for logout button
    document.getElementById('logout-btn').addEventListener('click', async () => {
      await logout();
    });
    
    // placeholder for all users dashboard, simulates clicking on a user 
    document.getElementById('test-user').addEventListener('click', async () => {
      showUserInfo(user);
    });
  }
  renderPreviewBanner();
}

function showAdminUsersPage(user, pushState = true) {
  saveCurrentPage('admin-users');
  
  if (pushState) {
    history.pushState({ page: 'admin-users' }, '', '#admin-users');
  }
  
  app.innerHTML = createAdminUsersPage();

  initAdminUsersPage(user, {
    onNavigateSiteControls: () => showSiteControls(user),
    onNavigateUserStats: () => showUserStats(user),
    onNavigateProfile: () => showProfile(user), // Show admin profile
    onLogout: async () => {
      await logout();
      showLogin();
    },
    onOpenUserDetails: (selectedUser) => { // Selected user is the user who the admin clicked on 
      // console.log('Open details for user:', user.id);
      handleUserDetails(selectedUser, {
        onNavigateSiteControls: () => showSiteControls(user),
        onNavigateUserStats:   () => showUserStats(user),
        onNavigateProfile:     () => showProfile(user), // Show admin profile
        onNavigateUsers: () => showAdminUsersPage(user),
        onLogout: async () => {
          await logout();
          showLogin();
        },
      });
    },
    onDeleteUser: (userId) => {
      console.log('Delete user with id:', userId);
      // later: call your backend / Firebase function to delete
    },
  });
}

function showSiteControls(user, pushState = true) {
  saveCurrentPage('admin-site-controls');
  
  if (pushState) {
    history.pushState({ page: 'admin-site-controls' }, '', '#admin-site-controls');
  }
  
  // Render the actual sitewide settings form
  app.innerHTML = createSitewideSettings();

  initSitewideSettings(user, {
    onNavigateProfile:     () => showProfile(user),
    onNavigateUsers: () => showAdminUsersPage(user),
    onNavigateUserStats:   () => showUserStats(user),
    onLogout: async () => {
      await logout();
      showLogin();
    },
  });
}

function showUserStats(user, pushState = true) {
  saveCurrentPage('admin-user-stats');
  
  if (pushState) {
    history.pushState({ page: 'admin-user-stats' }, '', '#admin-user-stats');
  }
  
  app.innerHTML = createAdminUserStatsPage();

  initAdminUserStatsPage(user, {
    onNavigateUsers: () => showAdminUsersPage(user),
    onNavigateSiteControls: () => showSiteControls(user),
    onNavigateProfile: () => showProfile(user),
    onLogout: async () => {
      await logout();
      showLogin();
    },
  });
}

function showPositionApplicants(user, position, pushState = true) {
  saveCurrentPage('position-applicants');
  currentPosition = position;
  
  // save position to localStorage for page reloads
  localStorage.setItem('currentPosition', JSON.stringify(position));
  
  if (pushState) {
    history.pushState({ page: 'position-applicants', position }, '', '#position-applicants');
  }
  
  app.innerHTML = createPositionApplicantsPage(position);
  initPositionApplicantsPage(user, position, {
    onBackToDashboard: () => {
      localStorage.removeItem('currentPosition');
      showDashboard(user);
    },
    onLogout: async () => {
      localStorage.removeItem('currentPosition');
      await logout();
      showLogin();
    },
    onNavigateProfile: () => {
      localStorage.removeItem('currentPosition');
      showProfile(user);
    },
    onNavigateHome: () => {
      sessionStorage.removeItem('currentPosition');
      showDashboard(user);
    },
    onNavigatePositionApplicants: (position) => {
      sessionStorage.removeItem('currentPosition');
      showPositionApplicants(user, position);
    },
  });
}

function showAdminProfilePage(user, pushState = true) {
  saveCurrentPage('admin-profile');
  
  if (pushState) {
    history.pushState({ page: 'admin-profile' }, '', '#profile');
  }
  
  app.innerHTML = createAdminProfilePage();

  initAdminProfilePage(user, {
    onBackToDashboard: () => showAdminUsersPage(user),
    onNavigateUsers: () => showAdminUsersPage(user),
    onNavigateStats: () => showUserStats(user),
    onNavigateSiteControls: () => showSiteControls(user),
    onLogout: async () => {
      await logout();
      showLogin();
    },
  });
}

// show profile page
function showProfile(user, pushState = true) {
  saveCurrentPage('profile');
  
  if (pushState) {
    history.pushState({ page: 'profile' }, '', '#profile');
  }
  
  if (user.role === 'jobseeker') {
    app.innerHTML = createJobSeekerProfile(user);
    initJobseekerProfile(user, async () => {
      await logout();
    }, () => {
      showDashboard(user); // navigate home to dashboard
    });
  } else if (user.role === 'employer') {
    app.innerHTML = createEmployerProfile(user);
    initEmployerProfile(user, async () => {
      await logout();
    }, () => {
      showDashboard(user); // navigate home to dashboard
    }, (position) => {
      showPositionApplicants(user, position);
    });
  } else if (user.role === 'admin') {
    app.innerHTML = createAdminProfilePage(user);
    initAdminProfilePage(user, {
      onBackToDashboard: () => showAdminUsersPage(user),
      onNavigateUsers: () => showAdminUsersPage(user),
      onNavigateStats: () => showUserStats(user),
      onNavigateSiteControls: () => showSiteControls(user),
      onLogout: async () => {
        await logout();
        showLogin();
      },
    });
  }
  renderPreviewBanner();
}

// show user info page (NOT USED ANYMORE, outdated code, was used for testing initially. Kept just in case something breaks by removing it)
// REMOVE BEFORE FINAL SUBMISSION IF NOT NEEDED
function showUserInfo(user) {
  saveCurrentPage('admin-dashboard'); // Change depending on actual name 
  
  if (user.role === 'admin') {
    app.innerHTML = createUserInformation(user);
    initUserInformation(user, async () => {
      await logout();
    }, () => {
      showDashboard(user); // navigate home to dashboard
    });
  } else {
    // placeholder for employer/admin profile
    app.innerHTML = `
      <div class="min-h-screen bg-gray-100 p-8">
        <h1 class="text-2xl font-bold">Profile</h1>
        <p class="text-gray-600 mt-4">Coming soon...</p>
        <button id="back-btn" class="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
          Back to Dashboard
        </button>
      </div>
    `;
    document.getElementById('back-btn').addEventListener('click', () => {
      showDashboard(user);
    });
  }
}

// start the app
init();