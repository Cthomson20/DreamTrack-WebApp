/**
 * Admin Profile Page
 * - Allows editing name, phone, location, toggles
 * - Change password
 * - Delete account
 * @module adminProfilePage
 * @author Fairooz Haque
 * @version 1.0.0

 */

import { doc, getDoc, updateDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { auth, db } from "../../firebase-config.js";
import { handlePasswordChange } from "../../services/profileServices.js";

// PAGE UI --------------------------------------------------------------------------------------

export function createAdminProfilePage(admin) {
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
            <button id="admin-users-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Active Users</button>
            <button id="admin-site-controls-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">Site Controls</button>
            <button id="admin-user-stats-btn" class="text-[--primary-color] hover:text-[--primary-color-hover] font-medium text-sm md:text-base">User Statistics</button>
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
        <div id="mobile-menu" class="sm:hidden absolute top-full left-0 right-0 shadow-lg z-50 border-t border-gray-200 overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0" style="background-color: #0D4A72;">
          <div class="flex flex-col py-2">
            <button id="mobile-users-btn" class="text-left px-4 py-3 font-medium transition-colors text-white hover:bg-opacity-80">Active Users</button>
            <button id="mobile-site-controls-btn" class="text-left px-4 py-3 font-medium transition-colors text-white hover:bg-opacity-80">Site Controls</button>
            <button id="mobile-user-stats-btn" class="text-left px-4 py-3 font-medium transition-colors text-white hover:bg-opacity-80">User Statistics</button>
            <button id="mobile-logout-btn" class="text-left px-4 py-3 font-medium border-t border-gray-200 transition-colors text-white hover:bg-opacity-80">Logout</button>
          </div>
        </div>
      </header>

      <!-- MAIN CONTENT -->
      <main class="max-w-4xl mx-auto px-4 py-8">

        <!-- PROFILE HEADER -->
        <div class="bg-white rounded-lg shadow p-6 mb-6">
          <div class="flex items-center gap-4">
            <div class="w-20 h-20 bg-[--primary-color] rounded-full flex items-center justify-center text-white text-3xl font-bold">
              ${admin.name ? admin.name.charAt(0).toUpperCase() : "A"}
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-800">${admin.name || "Admin User"}</h2>
              <p class="text-gray-600">${admin.email}</p>
              <span class="inline-block mt-1 px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                Administrator
              </span>
            </div>
          </div>
        </div>

        <!-- TABS -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b">
            <nav class="flex">
              <button id="tab-profile" class="profile-tab active px-6 py-4 border-b-2 border-[--primary-color] text-[--primary-color] font-medium">
                Profile Information
              </button>
              <button id="tab-security" class="profile-tab px-6 py-4 border-b-2 border-transparent text-gray-500 font-medium">
                Security
              </button>
            </nav>
          </div>

          <div id="tab-content" class="p-6">

            <!-- PROFILE TAB -->
            <div id="profile-content">

              <form id="admin-profile-form" class="space-y-6">

                <!-- First / Last Name -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium">First Name *</label>
                    <input id="admin-first-name" type="text" required class="w-full px-3 py-2 border rounded-md">
                  </div>
                  <div>
                    <label class="block text-sm font-medium">Last Name *</label>
                    <input id="admin-last-name" type="text" required class="w-full px-3 py-2 border rounded-md">
                  </div>
                </div>

                <!-- Email -->
                <div>
                  <label class="block text-sm font-medium">Email</label>
                  <input id="admin-email" disabled class="w-full px-3 py-2 border rounded bg-gray-200 text-gray-600">
                </div>

                <!-- Phone -->
                <div>
                  <label class="block text-sm font-medium">Phone Number</label>
                  <input id="admin-phone" type="tel" class="w-full px-3 py-2 border rounded-md">
                </div>

                <!-- Location -->
                <div>
                  <label class="block text-sm font-medium">Location</label>
                  <input id="admin-location" type="text" class="w-full px-3 py-2 border rounded-md">
                </div>

                <div id="admin-profile-message" class="hidden"></div>

                <!-- Buttons -->
                <div class="flex gap-3">
                  <button type="submit" class="flex-1 bg-[--primary-color] text-white py-2 rounded">Save Changes</button>
                  <button id="cancel-profile-btn" type="button" class="flex-1 bg-gray-300 py-2 rounded">Cancel</button>
                </div>

              </form>
            </div>

            <!-- SECURITY TAB -->
            <div id="security-content" class="hidden">

              <h3 class="text-lg font-semibold mb-4">Change Password</h3>

              <form id="admin-password-form" class="space-y-6">
                <div>
                  <label class="block text-sm font-medium">Current Password *</label>
                  <input id="admin-current-password" type="password" class="w-full px-3 py-2 border rounded-md">
                </div>

                <div>
                  <label class="block text-sm font-medium">New Password *</label>
                  <input id="admin-new-password" type="password" minlength="6" class="w-full px-3 py-2 border rounded-md">
                </div>

                <div>
                  <label class="block text-sm font-medium">Confirm New Password *</label>
                  <input id="admin-confirm-password" type="password" minlength="6" class="w-full px-3 py-2 border rounded-md">
                </div>

                <div id="admin-password-message" class="hidden"></div>

                <button type="submit" class="w-full bg-[--primary-color] text-white py-2 rounded">Change Password</button>
              </form>
            </div>

          </div>
        </div>

      </main>
    </div>
  `;
}


export function initAdminProfilePage(admin, { onBackToDashboard, onNavigateUsers, onNavigateStats, onNavigateSiteControls, onLogout }) {

  loadAdminData(admin.uid);
  setupTabs();
  setupMobileMenu(onNavigateUsers, onNavigateSiteControls, onNavigateStats, onLogout);

  document.getElementById("admin-profile-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    await saveAdminProfile(admin.uid);
  });

  document.getElementById("cancel-profile-btn").addEventListener("click", async () => {
    await loadAdminData(admin.uid);
  });

  document.getElementById("admin-password-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    await handlePasswordChange(
      document.getElementById("admin-current-password").value,
      document.getElementById("admin-new-password").value,
      document.getElementById("admin-confirm-password").value,
      (msg, type) => showMessage("admin-password-message", msg, type)
    );
  });

  document.getElementById("admin-users-btn").addEventListener("click", onNavigateUsers);
  document.getElementById("admin-site-controls-btn").addEventListener("click", onNavigateSiteControls);
  document.getElementById("admin-user-stats-btn").addEventListener("click", onNavigateStats);
  document.getElementById("admin-logout-btn").addEventListener("click", onLogout);
}


async function loadAdminData(userId) {
  const snap = await getDoc(doc(db, "users", userId));
  if (!snap.exists()) return;

  const data = snap.data();
  const [first, last] = (data.name || "").split(" ", 2);

  document.getElementById("admin-first-name").value = first || "";
  document.getElementById("admin-last-name").value = last || "";
  document.getElementById("admin-email").value = data.email || "";
  document.getElementById("admin-phone").value = data.phone || "";
  document.getElementById("admin-location").value = data.location || "";
}

async function saveAdminProfile(userId) {
  const firstName = document.getElementById("admin-first-name").value.trim();
  const lastName = document.getElementById("admin-last-name").value.trim();
  const fullName = `${firstName} ${lastName}`.trim();

  const phone = document.getElementById("admin-phone").value.trim();
  const location = document.getElementById("admin-location").value.trim();

  try {
    await updateProfile(auth.currentUser, { displayName: fullName });

    await updateDoc(doc(db, "users", userId), {
      name: fullName,
      firstName,
      lastName,
      phone,
      location,
      updatedAt: new Date(),
    });

    showMessage("admin-profile-message", "Profile updated successfully", "success");
  } catch (err) {
    showMessage("admin-profile-message", err.message, "error");
  }
}

function showMessage(id, text, type) {
  const el = document.getElementById(id);
  el.className = `p-3 rounded-md ${
    type === "success"
      ? "bg-green-50 text-green-800 border border-green-200"
      : "bg-red-50 text-red-800 border border-red-200"
  }`;
  el.textContent = text;
  el.classList.remove("hidden");

  setTimeout(() => el.classList.add("hidden"), 3000);
}

function setupTabs() {
  const profileTab = document.getElementById("tab-profile");
  const securityTab = document.getElementById("tab-security");
  const profileContent = document.getElementById("profile-content");
  const securityContent = document.getElementById("security-content");

  profileTab.addEventListener("click", () => {
    profileContent.classList.remove("hidden");
    securityContent.classList.add("hidden");

    profileTab.classList.add('border-[--primary-color]', 'text-[--primary-color]');
    profileTab.classList.remove('border-transparent', 'text-gray-500');
    securityTab.classList.remove('border-[--primary-color]', 'text-[--primary-color]');
    securityTab.classList.add('border-transparent', 'text-gray-500');
  });

  securityTab.addEventListener("click", () => {
    securityContent.classList.remove("hidden");
    profileContent.classList.add("hidden");

    securityTab.classList.add('border-[--primary-color]', 'text-[--primary-color]');
    securityTab.classList.remove('border-transparent', 'text-gray-500');
    profileTab.classList.remove('border-[--primary-color]', 'text-[--primary-color]');
    profileTab.classList.add('border-transparent', 'text-gray-500');
  });
}

function setupMobileMenu(onNavigateUsers, onNavigateSiteControls, onNavigateStats, onLogout) {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const icon = document.getElementById("hamburger-icon");

  btn.addEventListener("click", () => {
    const open = menu.style.maxHeight !== "0px";
    if (open) {
      menu.style.maxHeight = "0px";
      menu.style.opacity = "0";
      icon.style.transform = "rotate(0)";
    } else {
      menu.style.maxHeight = "300px";
      menu.style.opacity = "1";
      icon.style.transform = "rotate(90deg)";
    }
  });

  document.getElementById("mobile-users-btn").addEventListener("click", onNavigateUsers);
  document.getElementById("mobile-site-controls-btn").addEventListener("click", onNavigateSiteControls);
  document.getElementById("mobile-user-stats-btn").addEventListener("click", onNavigateStats);
  document.getElementById("mobile-logout-btn").addEventListener("click", onLogout);
}
