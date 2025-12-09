/**
 * Admin Active Users Page Component
 * - Shown as first page after admin login
 * - Displays cards for users in a grid layout
 * - Allows viewing and managing registered users
 * - Responsive design with search and filter capabilities
 * @module adminUsersPage
 * @author Fairooz Haque, Rainbow Peng
 * @version 1.0.0
 */

import { db } from '../../firebase-config.js';
import { collection, getDocs } from 'firebase/firestore';
import { createUserInformation, initUserInformation } from './adminViewUserInfo.js';

const app = document.querySelector('#app');

export function handleUserDetails(user, {
  onNavigateSiteControls = () => {},
  onNavigateUserStats = () => {},
  onNavigateProfile = () => {},
  onNavigateUsers = () => {},
  onLogout = () => {},
} = {}) {
  app.innerHTML = createUserInformation(user);
  initUserInformation(user, {
    onNavigateSiteControls,
    onNavigateUserStats,
    onNavigateProfile,
    onNavigateUsers,
    onLogout,
  });
}

/**
 * Admin "Active Users" page
 *  - Shown as first page after admin login
 *  - Displays cards for users in a grid layout
 */
export function createAdminUsersPage() {
  return `
    <div class="min-h-screen bg-gray-100">
      <!-- Header -->
      <header class="bg-white shadow relative">
        <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 class="text-2xl font-bold gap-2 flex items-center">
            <img src="../../src/images/logo.png" class="h-10 md:h-12 md:mr-2">
            <span class="md:inline">DreamTrack Admin</span>
          </h1>

          <!-- desktop navigation -->
          <div class="hidden sm:flex items-center gap-4 md:gap-4">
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
            <button id="mobile-site-controls-btn" class="text-left px-4 py-3 font-medium transition-colors">Site Controls</button>
            <button id="mobile-user-stats-btn" class="text-left px-4 py-3 font-medium transition-colors">User Statistics</button>
            <button id="mobile-profile-btn" class="text-left px-4 py-3 font-medium transition-colors">Profile</button>
            <button id="mobile-logout-btn" class="text-left px-4 py-3 font-medium border-t border-gray-200 transition-colors">Logout</button>
          </div>
        </div>
      </header>

      <!-- Main content -->
      <main class="max-w-7xl mx-auto px-4 py-8">
        <!-- Title + Filter -->
        <div class="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 class="text-2xl font-bold">Active Users</h2>
          <div class="flex flex-wrap gap-2 relative">
            <select id="user-filter"
              class="bg-white border border-gray-300 hover:bg-gray-50 font-medium rounded-lg text-sm px-5 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="all">All Users</option>
              <option value="jobseeker">Job Seekers</option>
              <option value="employer">Employers</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        </div>

        <!-- Cards grid -->
        <div id="admin-users-grid"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <!-- user cards injected by initAdminUsersPage -->
        </div>
      </main>
    </div>
  `;
}

// save current page to localStorage
function saveCurrentPage(page) {
  currentPage = page;
  localStorage.setItem('currentPage', page);
}

/**
 * Initialise the page:
 *  - loads users from Firestore
 *  - renders cards
 *  - wires up filter + header buttons
 */
export function initAdminUsersPage(
  adminUser,
  {
    onNavigateSiteControls = () => {},
    onNavigateUserStats = () => {},
    onNavigateProfile = () => {},
    onLogout = () => {},
    onOpenUserDetails = handleUserDetails, // Store reference to function that handles showing user details 
    onDeleteUser = async (id) => { console.log('TODO delete user', id); },
  } = {}
) {
  // --- desktop header buttons ---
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

  // --- mobile menu ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  
  mobileMenuBtn?.addEventListener('click', (e) => {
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

  const grid = document.getElementById('admin-users-grid');
  const filterSelect = document.getElementById('user-filter');

  let users = []; // will come from Firestore

  function getDisplayName(user) {
    const fromName = user.name;
    const fromFirstLast = `${user.firstName || ''} ${user.lastName || ''}`.trim();
    return fromName || fromFirstLast || '(No name)';
  }

  function getRole(user) {
    return (user.role || 'jobseeker').toLowerCase();
  }

  function getEmail(user) {
    return user.email || '(no email)';
  }

  function createUserCard(user) {
    const fullName = getDisplayName(user);
    const role = getRole(user);
    const email = getEmail(user);

    // Set card colors based on role
    const roleColors = {
      jobseeker: 'border-blue-500',
      employer: 'border-green-500',
      admin: 'border-purple-500'
    };
    
    const roleBadgeColors = {
      jobseeker: 'bg-blue-100 text-blue-800',
      employer: 'bg-green-100 text-green-800',
      admin: 'bg-purple-100 text-purple-800'
    };
    
    const borderColor = roleColors[role] || 'border-gray-300';
    const badgeColor = roleBadgeColors[role] || 'bg-gray-100 text-gray-800';

    return `
      <div 
        class="bg-white border-l-4 ${borderColor} rounded-lg shadow-md hover:shadow-lg px-6 py-4 relative cursor-pointer transition-all"
        data-user-id="${user.id}"
      >
        <!-- Header with role badge and delete button -->
        <div class="flex justify-between items-start mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-semibold ${badgeColor} capitalize">
            ${role}
          </span>
          <button 
            class="text-gray-400 hover:text-red-600 transition-colors"
            data-delete-user="${user.id}"
            title="Delete user"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        <!-- User Info -->
        <div class="space-y-2">
          <div>
            <h3 class="text-lg font-bold text-gray-800">${fullName}</h3>
          </div>
          
          <div class="flex items-center gap-2 text-sm text-gray-600">
            <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span class="truncate">${email}</span>
          </div>
        </div>

        <!-- Click to view details -->
        <div class="mt-4 pt-3 border-t border-gray-200">
          <div class="text-xs text-[--primary-color] font-medium flex items-center gap-1">
            <span>View Details</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    `;
  }

  function renderUsers(list) {
    if (!grid) return;

    if (!list.length) {
      grid.innerHTML = `
        <div class="col-span-full text-center text-gray-600 py-8">
          No users match this filter.
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map((u) => createUserCard(u)).join('');

    list.forEach((user) => {
      const card = grid.querySelector(`[data-user-id="${user.id}"]`);
      const deleteBtn = grid.querySelector(`[data-delete-user="${user.id}"]`);

      if (card) {
        card.addEventListener('click', (e) => {
          // ignore click if it was on the delete button
          if (
            e.target.closest('button') &&
            e.target.closest('button').dataset.deleteUser === user.id
          ) {
            return;
          }
          onOpenUserDetails(user);
        });
      }

      if (deleteBtn) {
        deleteBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          const confirmed = confirm(
            `Are you sure you want to delete user "${getDisplayName(user)}"?`
          );
          if (confirmed) {
            // For now: only update UI
            users = users.filter((u) => u.id !== user.id);
            applyFilter();
            await onDeleteUser(user.id);
          }
        });
      }
    });
  }

  function applyFilter() {
    const value = filterSelect?.value || 'all';
    if (value === 'all') {
      renderUsers(users);
    } else {
      renderUsers(users.filter((u) => getRole(u) === value));
    }
  }

  async function loadUsersFromFirestore() {
    if (!grid) return;
    grid.innerHTML = `
      <div class="col-span-full text-center text-gray-600 py-8">
        Loading users...
      </div>
    `;

    try {
      const snap = await getDocs(collection(db, 'users'));
      users = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      applyFilter();
    } catch (error) {
      console.error('Error loading users:', error);
      grid.innerHTML = `
        <div class="col-span-full text-center text-red-600 py-8">
          Error loading users: ${error.message}
        </div>
      `;
    }
  }

  loadUsersFromFirestore();

  // filter change
  filterSelect?.addEventListener('change', applyFilter);
}
