/** Sitewide settings for admins to handle debugging/maintenance
 * Features include
    - Preview employer/job seeker view
    - Export JSON (currently only saves the current page)
 * @module sitewideSettings
 * @author Elda Britu
 * @version 2.0.0
 */

import { db } from "../../firebase-config.js";
import { doc, getDoc, setDoc } from "firebase/firestore";

export function createSitewideSettings() {
  return `
    <div id="sitewide-settings-root" class="min-h-screen bg-gray-100">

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
            <div class="flex flex-col py-2">
              <button id="mobile-users-btn" class="text-white text-left px-4 py-3 font-medium transition-colors">Active Users</button>
              <button id="mobile-user-stats-btn" class="text-white text-left px-4 py-3 font-medium transition-colors">User Statistics</button>
              <button id="mobile-profile-btn" class="text-white text-left px-4 py-3 font-medium transition-colors">Profile</button>
              <button id="mobile-logout-btn" class="text-white text-left px-4 py-3 font-medium border-t border-gray-200 transition-colors">Logout</button>
            </div>
          </div>
        </div>
      </header>

    <!-- main content -->
    <main class="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
    <!-- Page title / header (matches the other pages' format) -->
    <div class="mb-6">
        <h1 class="text-2xl md:text-3xl font-bold mb-2">Sitewide Settings</h1>
        <p class="text-sm text-gray-600">
        Configure site settings and preview the site as different roles.
        <button id="settings-export-btn" class="float-right px-3 py-1 rounded border bg-blue-600 text-white">Export JSON</button>
        </p>
    </div>

    <!-- Preview card -->
    <div class="grid grid-cols-1 md:grid-cols-1 gap-6 mb-6">
        <section class="bg-white rounded-lg shadow p-6" aria-labelledby="preview-title">
        <div class="flex items-start justify-between mb-4">
            <div>
            <h2 id="preview-title" class="text-lg font-semibold text-gray-800">Preview</h2>
            <p class="text-sm text-gray-600 mt-1">Temporarily view the site as a jobseeker or employer.</p>
            </div>
        </div>

        <form id="preview-form" class="space-y-4" aria-describedby="preview-desc">
            <div>
            <label class="block">
                <span class="text-sm">Preview as</span>
                <select id="preview-role" class="mt-1 rounded border px-2 py-1 w-full">
                <option value="jobseeker">Jobseeker</option>
                <option value="employer">Employer</option>
                </select>
            </label>
            </div>

            <div class="mt-2">
            <button id="apply-preview" type="button" class="px-3 py-1 border rounded">Apply Preview</button>
            </div>

            <div id="preview-feedback" class="mt-3 text-sm" aria-live="polite"></div>
        </form>

        <p id="preview-desc" class="text-xs text-gray-500 mt-4">Use preview to check how messages and layout appear to different roles before saving.</p>
        </section>
    </div>
    </main>
    </div>
  `;
}

function getDefaultSettings() {
  return {
    lastUpdatedAt: new Date().toISOString()
  };
}

// Firestore helpers
async function loadSettingsFromFirestore() {
  try {
    const ref = doc(db, "config", "sitewide");
    const snap = await getDoc(ref);
    if (snap.exists && snap.exists()) {
      return snap.data();
    }
    return null;
  } catch (err) {
    console.warn("Firestore read failed:", err);
    throw err;
  }
}

function loadSettingsFromLocal() {
  try {
    const raw = localStorage.getItem("sitewideSettings");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn("localStorage parse failed", e);
    return null;
  }
}

export function initSitewideSettings(user, callbacks = {}) {
  
  const {
    onNavigateProfile= () => {},
    onNavigateUsers = () => {},
    onNavigateUserStats = () => {},
    onLogout = () => {},
  } = callbacks;

  const root = document.getElementById("sitewide-settings-root") || document.getElementById("app");
  if (!root) {
    console.error("sitewide settings root not found");
    return;
  }

  // form elements
  const exportBtn = document.getElementById("settings-export-btn");
  const previewRole = document.getElementById("preview-role");
  const applyPreviewBtn = document.getElementById("apply-preview");
  const previewFeedback = document.getElementById("preview-feedback");
  const statusEl = document.getElementById("settings-status") || document.getElementById("settings-status-text");

  // header / mobile menu elements (from shared header)
  const headerActiveUsersBtn = document.getElementById('admin-users-btn');
  const headerUserStatsBtn = document.getElementById('admin-user-stats-btn');
  const headerProfileBtn = document.getElementById('admin-profile-btn');
  const headerLogoutBtn = document.getElementById('admin-logout-btn');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');

  let currentSettings = getDefaultSettings();

  function formatStatusLocal(msg, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.style.color = isError ? "crimson" : "inherit";
  }

  function populateForm(settings) {
    if (previewRole) previewRole.value = settings.previewRole || "jobseeker";
    formatStatusLocal("Settings ready. Edit, Save, or Export.");
  }

  function collectForm() {
    return {
      previewRole: previewRole ? previewRole.value : "jobseeker",
      lastUpdatedAt: new Date().toISOString()
    };
  }

  // Restore persisted preview from localStorage (called during loadToForm)
  function restorePersistedPreviewIfAny() {
    try {
      const raw = localStorage.getItem('sitePreview');
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.role) {
        window.__SITE_PREVIEW__ = parsed;
        if (previewRole) previewRole.value = parsed.role;
        if (previewFeedback) previewFeedback.textContent = `Preview restored as ${parsed.role}.`;
        // notify main app to apply preview (main.js should listen)
        window.dispatchEvent(new CustomEvent('site-preview-changed', { detail: parsed }));
        formatStatusLocal("Preview restored from previous session.");
      }
    } catch (err) {
      console.warn("Could not restore persisted preview:", err);
    }
  }

  // Load settings sequence (Firestore -> local -> defaults)
  async function loadToForm() {
    formatStatusLocal("Loading settings...");
    let loaded = null;
    try {
      loaded = await loadSettingsFromFirestore();
    } catch (e) {
      console.warn("Firestore load failed, falling back to local:", e);
      loaded = null;
    }
    if (!loaded) {
      const local = loadSettingsFromLocal();
      if (local) loaded = local;
    }
    if (!loaded) loaded = getDefaultSettings();
    currentSettings = { ...getDefaultSettings(), ...loaded };
    populateForm(currentSettings);

    // restore preview after settings are loaded
    restorePersistedPreviewIfAny();
  }

  // Header wiring (desktop)
  headerActiveUsersBtn?.addEventListener('click', () => {
    if (typeof onNavigateUsers === 'function') onNavigateUsers();
  });

  headerUserStatsBtn?.addEventListener('click', () => {
    if (typeof onNavigateUserStats === 'function') onNavigateUserStats();
  });

  headerProfileBtn?.addEventListener('click', () => {
    if (typeof onNavigateProfile === 'function') onNavigateProfile(user);
  });

  headerLogoutBtn?.addEventListener('click', () => {
    if (typeof onLogout === 'function') onLogout();
  });

  // Mobile menu toggle + wiring
  const closeMobileMenu = () => {
    if (mobileMenu) {
      mobileMenu.style.maxHeight = '0px';
      mobileMenu.style.opacity = '0';
    }
    if (hamburgerIcon) hamburgerIcon.style.transform = 'rotate(0deg)';
  };

  mobileMenuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileMenu && mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== '0px';
    if (isOpen) {
      closeMobileMenu();
    } else {
      if (mobileMenu) {
        mobileMenu.style.backgroundColor = 'var(--primary-color)';
        mobileMenu.style.maxHeight = '300px';
        mobileMenu.style.opacity = '1';
      }
      if (hamburgerIcon) hamburgerIcon.style.transform = 'rotate(90deg)';
    }
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (mobileMenuBtn && mobileMenu && !mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      closeMobileMenu();
    }
  });
  
  document.getElementById('mobile-users-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    if (typeof onNavigateUsers === 'function') onNavigateUsers();
  });

  document.getElementById('mobile-user-stats-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    if (typeof onNavigateUserStats === 'function') onNavigateUserStats();
  });

  document.getElementById('mobile-profile-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    if (typeof onNavigateProfile === 'function') onNavigateProfile(user);
  });
  
  document.getElementById('mobile-logout-btn')?.addEventListener('click', () => {
    closeMobileMenu();
    if (typeof onLogout === 'function') onLogout();
  });

  // Export JSON
  exportBtn?.addEventListener("click", () => {
    try {
      // collect the current form values
      const form = collectForm();  

      // include any loaded/unsaved settings object
      const effectiveSettings = currentSettings || {};

      // include preview info if present
      let persistedPreview = null;
      try {
        const rawPreview = localStorage.getItem("sitePreview");
        if (rawPreview) persistedPreview = JSON.parse(rawPreview);
      } catch (e) { /* ignore parse errors */ }

      const payload = {
        exportedAt: new Date().toISOString(),
        form,
        effectiveSettings,
        preview: persistedPreview || (window.__SITE_PREVIEW__ || null),
      };

      // filename with timestamp
      const ts = new Date().toISOString().replace(/[:.]/g, "-");
      const filename = `sitewideSettings-${ts}.json`;

      // download logic
      const jsonString = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });
      if (window.navigator && window.navigator.msSaveOrOpenBlob) {
        window.navigator.msSaveOrOpenBlob(blob, filename);
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }

      formatStatusLocal?.("Export complete.");
    } catch (err) {
      console.error("Export failed:", err);
      formatStatusLocal?.("Export failed.", true);
    }
  });

  // Apply preview (persist + notify)
  applyPreviewBtn?.addEventListener("click", () => {
    const role = previewRole ? previewRole.value : null;
    if (!role) {
      formatStatusLocal("Please choose a role to preview.", true);
      return;
    }
    const preview = {
      role,
      createdAt: new Date().toISOString()
    };

    // persist and expose globally
    window.__SITE_PREVIEW__ = preview;
    try { localStorage.setItem('sitePreview', JSON.stringify(preview)); } catch (e) { console.warn('persist preview failed', e); }

    if (previewFeedback) previewFeedback.textContent = `Preview applied as ${role}. (Client-side only)`;
    window.dispatchEvent(new CustomEvent('site-preview-changed', { detail: preview }));
    formatStatusLocal("Preview applied.");
  });


  // Apply preview (persist + notify)
  applyPreviewBtn?.addEventListener("click", () => {
    const role = previewRole ? previewRole.value : null;
    if (!role) {
      formatStatusLocal("Please choose a role to preview.", true);
      return;
    }
    const preview = {
      role,
      createdAt: new Date().toISOString()
    };

    // persist and expose globally
    window.__SITE_PREVIEW__ = preview;
    try { localStorage.setItem('sitePreview', JSON.stringify(preview)); } catch (e) { console.warn('persist preview failed', e); }

    if (previewFeedback) previewFeedback.textContent = `Preview applied as ${role}. (Client-side only)`;
    // notify app (main.js should listen to this event)
    window.dispatchEvent(new CustomEvent('site-preview-changed', { detail: preview }));
    formatStatusLocal("Preview applied.");
  });

  // Initial load
  loadToForm().catch((e) => {
    console.warn("Initial load failed:", e);
    const local = loadSettingsFromLocal();
    if (local) {
      currentSettings = local;
      populateForm(currentSettings);
      formatStatusLocal("Loaded settings from localStorage.");
    } else {
      currentSettings = getDefaultSettings();
      populateForm(currentSettings);
      formatStatusLocal("Using default settings.", true);
    }
  });

  // accessibility nicety: focus preview select if present
  try { previewRole?.focus(); } catch (e) { }
}
