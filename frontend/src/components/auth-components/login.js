/**
 * Login Component
 * - Displays login form for user authentication
 * - Handles email and password validation
 * - Integrates with Firebase authentication service
 * - Provides navigation to registration page
 * - Responsive design with error handling
 * @module login
 * @author Christopher Thomson
 * @version 1.0.0
 */

import { login } from '../../services/authServices.js';

export function createLoginForm() {
  return `
    <div class="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4 gap-6">
      <h1 class="text-4xl md:text-5xl font-bold flex items-center gap-3">
        <img src="../../src/images/logo.png" class="h-14 md:h-16">
        <span class="md:inline">DreamTrack</span>
      </h1>
      
      <div class="bg-white rounded-lg shadow-md p-8 w-full max-w-lg">
        <h1 class="text-2xl font-bold mb-6 flex items-center gap-2">
          <i class="fas fa-exclamation-circle" style="font-size:20px"></i>
          Sign-In
        </h1>
        <p class="text-xs text-gray-400 mb-6">Please enter your credentials to access your account.</p>

        <form id="login-form" class="space-y-4">
          <!-- email input -->
          <div>
            <input 
              type="email" 
              id="login-email"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Email"
              required
            />
          </div>
          
          <!-- password input -->
          <div>
            <input 
              type="password" 
              id="login-password"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Password"
              required
            />
          </div>
          
          <!-- error message -->
          <div id="login-error" class="hidden text-red-600 text-sm"></div>
          
          <!-- submit button -->
          <button 
            type="submit"
            class="w-full bg-[var(--primary-color)] text-white py-2 rounded-md hover:bg-[var(--primary-color-hover)] transition-colors font-medium"
          >
            Sign In
          </button>
        </form>
        
        <!-- register link -->
        <p class="text-center text-sm text-gray-600 mt-4">
          Don't have an account? 
          <a href="#" id="goto-register" class="text-blue-600 hover:underline">
            Create one
          </a>
        </p>
      </div>
    </div>
  `;
}

export function initLoginForm(onSuccess, onSwitchToRegister) {
  const form = document.getElementById('login-form');
  const errorDiv = document.getElementById('login-error');
  const registerLink = document.getElementById('goto-register');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // hide previous errors
    errorDiv.classList.add('hidden');
    
    // get form values
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    // validate
    if (!email || !password) {
      errorDiv.textContent = 'Please fill in all fields';
      errorDiv.classList.remove('hidden');
      return;
    }
    
    // disable button
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';
    
    // login
    const result = await login(email, password);
    
    if (result.success) {
      onSuccess(result.user);
    } else {
      errorDiv.textContent = result.error;
      errorDiv.classList.remove('hidden');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sign In';
    }
  });
  
  registerLink.addEventListener('click', (e) => {
    e.preventDefault();
    onSwitchToRegister();
  });
}