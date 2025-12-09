/**
 * Registration Component
 * - Displays registration form for new user account creation
 * - Handles user input validation (name, email, password, role)
 * - Supports job seeker and employer account types
 * - Integrates with Firebase authentication service
 * - Provides navigation back to login page
 * - Responsive design with comprehensive error handling
 * @module register
 * @author Christopher Thomson
 * @version 1.0.0
 */

import { register } from '../../services/authServices';

export function createRegisterForm() {
    return `
    <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div class="bg-white rounded-lg shadow-md p-8 w-full max-w-lg">
        <h1 class="text-2xl font-bold mb-6">Create Account</h1>
        
        <form id="register-form" class="space-y-4">
          <!-- first name input -->
          <div>
            <input 
              type="text" 
              id="register-first-name"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="First Name"
              required
            />
          </div>
          
          <!-- last name input -->
          <div>
            <input 
              type="text" 
              id="register-last-name"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Last Name"
              required
            />
          </div>
          
          <!-- email input -->
          <div>
            <input 
              type="email" 
              id="register-email"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Email"
              required
            />
          </div>
          
          <!-- password input -->
          <div>
            <input 
              type="password" 
              id="register-password"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Password"
              required
              minlength="6"
            />
            <p class="text-xs text-gray-400 mt-1">Minimum 6 characters</p>
          </div>
          
          <!-- role selection -->
          <div>
            <label for="register-role" class="block text-sm font-medium text-[--primary-color] mb-2">
              Select Account Type
            </label>
            <select 
              id="register-role" 
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              required
            >
              <option value="" disabled selected>Select Account Type</option>
              <option value="jobseeker">Job Seeker</option>
              <option value="employer">Employer</option>
            </select>
          </div>
          
          <!-- company name (only for employers) -->
          <div id="company-name-field" class="hidden">
            <input 
              type="text" 
              id="register-company-name"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Company Name"
            />
          </div>
          
          <!-- error message -->
          <div id="register-error" class="hidden text-red-600 text-sm"></div>
          
          <!-- submit button -->
          <button 
            type="submit"
            class="w-full bg-[var(--primary-color)] text-white py-2 rounded-md hover:bg-[var(--primary-color-hover)] transition-colors font-medium"
          >
            Create Account
          </button>
        </form>
        
        <!-- login link -->
        <p class="text-center text-sm text-gray-600 mt-4">
          Already have an account? 
          <a href="#" id="goto-login" class="text-blue-600 hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  `;
}

export function initRegisterForm(onSuccess, onSwitchToLogin) {
    const form = document.getElementById('register-form');
    const errorDiv = document.getElementById('register-error');
    const loginLink = document.getElementById('goto-login');
    const roleSelect = document.getElementById('register-role');
    const companyNameField = document.getElementById('company-name-field');
    const companyNameInput = document.getElementById('register-company-name');

    // show/hide company name field based on role
    roleSelect.addEventListener('change', (e) => {
        if (e.target.value === 'employer') {
            companyNameField.classList.remove('hidden');
            companyNameInput.required = true;
        } else {
            companyNameField.classList.add('hidden');
            companyNameInput.required = false;
            companyNameInput.value = '';
        }
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // hide prev errors
        errorDiv.classList.add('hidden');

        // get form values inputted
        const firstName = document.getElementById('register-first-name').value.trim();
        const lastName = document.getElementById('register-last-name').value.trim();
        const name = `${firstName} ${lastName}`;
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value;
        const role = document.getElementById('register-role').value;
        const companyName = role === 'employer' ? companyNameInput.value.trim() : null;

        // validation
        if (!firstName || !lastName || !email || !password || !role){
            errorDiv.textContent = 'Please fill in all fields'
            errorDiv.classList.remove('hidden');
            return;
        }

        // validate company name for employers
        if (role === 'employer' && !companyName) {
            errorDiv.textContent = 'Please enter a company name';
            errorDiv.classList.remove('hidden');
            return;
        }

        // disable submit button
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating account...'

        // register
        const result = await register(email, password, name, role, firstName, lastName, companyName);

        if (result.success) {
            onSuccess(result.user);
        } else {
            errorDiv.textContent = result.error;
            errorDiv.classList.remove('hidden');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Create Account';
        }
    });

    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        onSwitchToLogin();
    });
}