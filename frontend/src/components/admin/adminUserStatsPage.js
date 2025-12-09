/**
 * Admin User Statistics Page Component
 * - Displays comprehensive statistics dashboard for admin monitoring
 * - Monitor volume of job postings, application activity, and user registrations
 * - Shows user counts by role, application metrics, and position statistics
 * - Includes data visualization with Chart.js bar graphs
 * - Features caching system to reduce Firestore reads
 * - Responsive design with real-time data from Firestore collections
 * @module adminUserStatsPage
 * @author Fairooz Haque
 * @version 1.0.0
 */

import { db } from '../../firebase-config.js';
import { collection, getDocs } from 'firebase/firestore';
import Chart from 'chart.js/auto';

export function createAdminUserStatsPage() {
  return `
    <div class="min-h-screen bg-gray-100 flex flex-col">

      <!-- Header -->
      <header class="bg-white shadow relative">
        <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 class="text-2xl font-bold gap-2 flex items-center">
            <img src="../../src/images/logo.png" class="h-10 md:h-12 md:mr-2">
            <span class="md:inline">DreamTrack Admin</span>
          </h1>

          <!-- desktop navigation -->
          <div class="hidden sm:flex items-center gap-4 md:gap-4">
            <button id="stats-users-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Active Users</button>
            <button id="stats-site-controls-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Site Controls</button>
            <button id="stats-profile-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Profile</button>
            <button id="stats-logout-btn" class="focus:outline-none text-white bg-red-700 hover:bg-red-800 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-red-600 dark:hover:bg-red-700">Logout</button>
          </div>

          <!-- mobile hamburger button -->
          <button id="stats-mobile-menu-toggle" class="sm:hidden p-2 text-gray-600 hover:text-gray-800 focus:outline-none">
            <svg id="stats-hamburger-icon" class="w-6 h-6 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>

        <!-- mobile menu -->
        <div id="stats-mobile-menu" class="sm:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-50 border-t border-gray-200 overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0">
          <div class="flex flex-col py-2">
            <button id="stats-users-btn-mobile" class="text-left px-4 py-3 font-medium transition-colors">Active Users</button>
            <button id="stats-site-controls-btn-mobile" class="text-left px-4 py-3 font-medium transition-colors">Site Controls</button>
            <button id="stats-profile-btn-mobile" class="text-left px-4 py-3 font-medium transition-colors">Profile</button>
            <button id="stats-logout-btn-mobile" class="text-left px-4 py-3 font-medium border-t border-gray-200 transition-colors">Logout</button>
          </div>
        </div>
      </header>

      <!-- main content -->
      <main class="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div class="mb-6">
          <h1 class="text-2xl md:text-3xl font-bold mb-2">User Statistics</h1>
          <p class="text-sm text-gray-600">
            Monitor volume of job postings, application activity, and user registrations.
          </p>
        </div>

        <p id="stats-error-message" class="mb-4 text-sm text-red-600 hidden"></p>

        <!-- chart Section -->
        <div class="bg-white rounded-lg shadow p-6 mb-6">
          <h2 class="text-lg font-semibold  mb-2">Users and Applicants Overview</h2>
          <p class="text-sm text-gray-600 mb-6">
            Visual breakdown of job seekers, employers, admins, and total applicants
          </p>
          <div class="h-64">
            <canvas id="user-role-chart"></canvas>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <!-- Total users -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-blue-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Total Registered Users</h2>
              <svg class="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <p id="stat-total-users" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">All users in the system</p>
          </div>

          <!-- Job Seekers -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-blue-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Job Seekers</h2>
              <svg class="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
            <p id="stat-jobseekers" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">Candidates seeking jobs</p>
          </div>

          <!-- Employers -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-green-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Employers</h2>
              <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <p id="stat-employers" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">Companies hiring</p>
          </div>

          <!-- Admins -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-purple-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Admins</h2>
              <svg class="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <p id="stat-admins" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">System administrators</p>
          </div>

          <!-- Total Applications -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-yellow-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Total Applications</h2>
              <svg class="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <p id="stat-total-applications" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">Applications submitted</p>
          </div>

          <!-- Total Positions -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-orange-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Total Positions</h2>
              <svg class="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
            <p id="stat-total-positions" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">Job positions posted</p>
          </div>

          <!-- Avg Applicants per Position -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-teal-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Avg Applicants/Position</h2>
              <svg class="w-8 h-8 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
            <p id="stat-avg-applicants" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">Average per position</p>
          </div>

          <!-- Applicants With Accounts -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-green-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Applicants w/ Account</h2>
              <svg class="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <p id="stat-with-account-applicants" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">Registered applicants</p>
          </div>

          <!-- Applicants Without Accounts -->
          <div class="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 border-red-500">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-sm font-semibold text-gray-600">Applicants w/o Account</h2>
              <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
              </svg>
            </div>
            <p id="stat-no-account-applicants" class="text-4xl font-bold text-gray-800 mb-2">—</p>
            <p class="text-xs text-gray-500">External applicants</p>
          </div>
        </div>

        <!-- Data Summary -->
        <div class="bg-white rounded-lg shadow p-6">
          <h2 class="text-lg font-semibold text-gray-800 mb-2">Data Source</h2>
          <p id="stats-data-summary" class="text-sm text-gray-700">
            Loading statistics from Firestore...
          </p>
        </div>
      </main>
    </div>
  `;
}

/**
 * Initialise the statistics page:
 *  - loads users from 'users'
 *  - loads applications from 'applications'
 */
export function initAdminUserStatsPage(
  adminUser,
  {
    onNavigateUsers = () => {},
    onNavigateSiteControls = () => {},
    onNavigateProfile = () => {},
    onLogout = () => {},
  } = {}
) {
  // --- mobile menu ---
  const mobileMenuBtn = document.getElementById('stats-mobile-menu-toggle');
  const mobileMenu = document.getElementById('stats-mobile-menu');
  const hamburgerIcon = document.getElementById('stats-hamburger-icon');
  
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
  
  // --- header navigation ---
  document.getElementById('stats-users-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateUsers();
  });
  document.getElementById('stats-users-btn-mobile')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateUsers();
  });
  document.getElementById('stats-site-controls-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateSiteControls();
  });
  document.getElementById('stats-site-controls-btn-mobile')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateSiteControls();
  });
  document.getElementById('stats-profile-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateProfile();
  });
  document.getElementById('stats-profile-btn-mobile')?.addEventListener('click', () => {
    closeMobileMenu();
    onNavigateProfile();
  });
  document.getElementById('stats-logout-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    onLogout();
  });
  document.getElementById('stats-logout-btn-mobile')?.addEventListener('click', () => {
    closeMobileMenu();
    onLogout();
  });

  const totalUsersEl = document.getElementById('stat-total-users');
  const jobseekersEl = document.getElementById('stat-jobseekers');
  const employersEl = document.getElementById('stat-employers');
  const adminsEl = document.getElementById('stat-admins');
  const totalAppsEl = document.getElementById('stat-total-applications');
  const totalPositionsEl = document.getElementById('stat-total-positions');
  const avgApplicantsEl = document.getElementById('stat-avg-applicants');
  const noAccountApplicantsEl = document.getElementById('stat-no-account-applicants');
  const withAccountApplicantsEl = document.getElementById('stat-with-account-applicants');
  const dataSummaryEl = document.getElementById('stats-data-summary');
  const errorEl = document.getElementById('stats-error-message');

  const roleChartCanvas = document.getElementById('user-role-chart');
  let roleChart = null;

  // cache for statistics data
  const CACHE_KEY = 'admin_stats_cache';
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  function getCachedStats() {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return null;
      
      const { data, timestamp } = JSON.parse(cached);
      const now = Date.now();
      
      // check if cache is still valid
      if (now - timestamp < CACHE_DURATION) {
        return data;
      }
      
      // cache expired, remove it
      localStorage.removeItem(CACHE_KEY);
      return null;
    } catch (error) {
      console.warn('Error reading cache:', error);
      return null;
    }
  }

  function setCachedStats(data) {
    try {
      const cacheData = {
        data,
        timestamp: Date.now()
      };
      localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    } catch (error) {
      console.warn('Error setting cache:', error);
    }
  }

  function displayStats(data) {
    const {
      totalUsers,
      jobseekers,
      employers,
      admins,
      totalApplicants,
      totalPositions,
      totalApps,
      applicantsWithAccounts,
      applicantsWithoutAccounts,
      avgApplicants
    } = data;

    // update stat cards
    if (totalUsersEl) totalUsersEl.textContent = String(totalUsers);
    if (jobseekersEl) jobseekersEl.textContent = String(jobseekers);
    if (employersEl) employersEl.textContent = String(employers);
    if (adminsEl) adminsEl.textContent = String(admins);
    if (totalAppsEl) totalAppsEl.textContent = totalApps ? String(totalApps) : '0';
    if (totalPositionsEl) totalPositionsEl.textContent = String(totalPositions);
    if (avgApplicantsEl) avgApplicantsEl.textContent = avgApplicants;
    if (noAccountApplicantsEl) {
      noAccountApplicantsEl.textContent = String(applicantsWithoutAccounts);
    }
    if (withAccountApplicantsEl) {
      withAccountApplicantsEl.textContent = String(applicantsWithAccounts);
    }

    // --- build / update chart for roles + applicants ---
      if (roleChartCanvas) {
        const ctx = roleChartCanvas.getContext('2d');

        // destroy existing chart if reloading
        if (roleChart) {
          roleChart.destroy();
        }

        roleChart = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['Job Seekers', 'Employers', 'Admins', 'Applicants'],
            datasets: [
              {
                label: 'Count',
                data: [jobseekers, employers, admins, totalApplicants],
                backgroundColor: [
                  'rgba(59, 130, 246, 0.7)',   // blue
                  'rgba(16, 185, 129, 0.7)',   // green
                  'rgba(168, 85, 247, 0.7)',   // purple
                  'rgba(245, 158, 11, 0.7)',   // amber/orange
                ],
                borderColor: [
                  'rgb(37, 99, 235)',
                  'rgb(5, 150, 105)',
                  'rgb(147, 51, 234)',
                  'rgb(217, 119, 6)',
                ],
                borderWidth: 1,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              x: {
                border: {
                  display: false,
                },
              },
              y: {
                beginAtZero: true,
                border: {
                  display: false,
                },
                ticks: {
                  precision: 0,
                },
              },
            },
            plugins: {
              legend: {
                display: false,
              },
            },
          },
        });
      }
  }

  async function loadStats() {
    try {
      // check cache first
      const cachedData = getCachedStats();
      
      if (cachedData) {
        console.log('Using cached statistics data');
        displayStats(cachedData);
        if (dataSummaryEl) {
          dataSummaryEl.textContent = 'Using cached data (Source: Firestore Database - users, applications, positions collections).';
        }
        return;
      }

      console.log('Fetching fresh statistics data from Firestore');
      
      // --- load users ---
      const usersSnap = await getDocs(collection(db, 'users'));
      const users = usersSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

      const totalUsers = users.length;
      let jobseekers = 0;
      let employers = 0;
      let admins = 0;

      users.forEach((u) => {
        const role = (u.role || 'jobseeker').toLowerCase();
        if (role === 'admin') admins++;
        else if (role === 'employer') employers++;
        else jobseekers++;
      });

      // Get all jobseeker emails for account matching
      const jobseekerEmails = new Set(
        users.filter(u => (u.role || 'jobseeker').toLowerCase() === 'jobseeker').map(u => u.email)
      );

      // --- load applications ---
      let totalApps = 0;
      const statusCounts = {};

      try {
        const appsSnap = await getDocs(collection(db, 'applications'));
        const apps = appsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
        totalApps = apps.length;

        apps.forEach((app) => {
          const status = (app.status || 'unknown').toLowerCase();
          statusCounts[status] = (statusCounts[status] || 0) + 1;
        });
      } catch (appErr) {
        console.warn('Error loading applications (maybe collection missing):', appErr);
      }

      // --- load positions and applicants ---
      let totalPositions = 0;
      let totalApplicants = 0;
      const allApplicantEmails = new Set();

      try {
        const positionsSnap = await getDocs(collection(db, 'positions'));
        totalPositions = positionsSnap.docs.length;

        for (const posDoc of positionsSnap.docs) {
          const applicantsSnap = await getDocs(collection(db, 'positions', posDoc.id, 'applicants'));
          totalApplicants += applicantsSnap.docs.length;

          applicantsSnap.docs.forEach((appDoc) => {
            const appData = appDoc.data();
            if (appData.email) {
              allApplicantEmails.add(appData.email);
            }
          });
        }
      } catch (posErr) {
        console.warn('Error loading positions/applicants:', posErr);
      }

      // Check which applicant emails have accounts
      let applicantsWithAccounts = 0;
      allApplicantEmails.forEach(email => {
        if (jobseekerEmails.has(email)) {
          applicantsWithAccounts++;
        }
      });
      const applicantsWithoutAccounts = allApplicantEmails.size - applicantsWithAccounts;

      // Calculate average applicants per position
      const avgApplicants = totalPositions > 0 ? (totalApplicants / totalPositions).toFixed(1) : '0';

      // Cache the stats data
      const statsData = {
        totalUsers,
        jobseekers,
        employers,
        admins,
        totalApps,
        statusCounts,
        totalPositions,
        totalApplicants,
        applicantsWithAccounts,
        applicantsWithoutAccounts,
        avgApplicants
      };
      setCachedStats(statsData);

      // Display stats
      displayStats(statsData);

      if (dataSummaryEl) {
        dataSummaryEl.textContent = `Data Source: Firestore Database | Loaded ${totalUsers} users, ${
          totalApps || 0
        } applications, ${totalPositions} positions, and ${totalApplicants} applicants from collections: users, applications, positions/applicants.`;
      }
    } catch (err) {
      console.error('Error loading statistics:', err);
      if (errorEl) {
        errorEl.textContent = `Error loading statistics: ${err.message}`;
        errorEl.classList.remove('hidden');
      }
      if (dataSummaryEl) {
        dataSummaryEl.textContent = 'Error loading data from Firestore Database.';
      }
    }
  }

  loadStats();
}
