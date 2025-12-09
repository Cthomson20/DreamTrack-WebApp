# DreamTrack 🎯

**SENG 513 Web-Based Systems - Final Project (Group 2)**

A comprehensive job application tracking platform designed to streamline the job search and hiring process for job seekers, employers, and administrators.

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Mobile Strategy](#mobile-strategy)
- [Project Timeline](#project-timeline)
- [User Roles](#user-roles)
- [Contributing](#contributing)

---

## 🎯 About

DreamTrack is a modern, mobile-first web application that helps job seekers manage their applications, enables employers to track candidates through their hiring pipeline, and provides administrators with comprehensive platform oversight. Built with a serverless architecture using Firebase and modern web technologies, DreamTrack delivers a seamless, real-time experience across all devices.

**Target Users:**
- **Job Seekers** (primarily students and recent graduates)
- **Employers** (recruiters and hiring managers)
- **Platform Administrators**

---

## ✨ Features

### 🔐 Core Features (Early Release - v1.0)

#### For Job Seekers
- **Application Dashboard** - Track all applications with detailed information:
  - Job title, company, role, location
  - Salary range
  - Application dates (posted/applied)
  - Contact information
  - Industry and description/notes
  - Application status tracking
- **Visual Status Tracking** - Donut charts and flow diagrams showing application pipeline
- **Profile Management** - User profiles with optional picture upload
- **Account Settings** - Password management, notification preferences, privacy controls

#### For Employers
- **Applicant Pipeline** - Drag-and-drop interface for managing candidates through hiring stages
- **Company Profile** - Showcase business information, founding date, location
- **Visual Analytics** - Track applicant status with interactive charts
- **Candidate Rating System** - Rate and rank potential hires

#### For Administrators
- **User Management** - View, add, or deactivate users
- **Credential Management** - Access and modify user credentials
- **Error Monitoring** - System error logs and diagnostics
- **Registration Controls** - Enable/disable new user registration
- **Platform Analytics** - Monitor job postings, applications, and user registrations
- **Broadcast Messaging** - Send platform-wide announcements

### 🚀 Advanced Features (Later Release - v2.0)

- **Document Management** - Upload and manage CVs/cover letters
- **Job Listings Integration** - Web scraper or API integration for real-time job postings
- **Messaging System** - Direct communication between job seekers and employers
- **Notifications** - Application reminders and status updates
- **QR/HTTPS Account Sharing** - Share profiles via QR codes or links
- **Location Mapping** - Visual map display of job locations
- **Calendar Integration** - Track important dates and deadlines
- **Employee Search & Suggestions** - AI-powered candidate matching

---

## 🛠️ Technology Stack

### Frontend
- **JavaScript** - Core programming language
- **HTML5** - Structure and markup
- **CSS3** - Styling
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Chart.js** - Data visualizations

### Backend
- **Firebase Cloud Backend Capabilitied** - Firebase provides majority of Server-side Business logic through the cloud
- **Firebase Admin SDK** - Token verification, user management, custom claims

### Authentication & Database
- **Firebase Authentication** - Email/password and social login
- **Cloud Firestore** - Real-time NoSQL database with offline support
- **Firebase Storage** - Object storage for documents and images

### DevOps & Tools
- **Docker & Docker Compose** - Containerization
- **GitLab** - Version control and collaboration
- **Local Firebase Emulator Suite** - Offline development and testing
- **Ngrok** - Development tunneling and testing

---

## 🚀 Getting Started

### Prerequisites
- **Docker** and **Docker Compose** installed
- **Node.js 20+** (if running locally without Docker)
- **Firebase project** set up (for production)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://csgit.ucalgary.ca/christopher.thomson/seng513-202501-group-2.git
   cd seng513-202501-group-2
   ```

2. **Set up environment variables**
   
   Edit `.env` with your actual Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_actual_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_actual_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_actual_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_actual_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_actual_sender_id
   VITE_FIREBASE_APP_ID=your_actual_app_id
   ```
   
   > **Note for Team Members:** See documents/seng513-deployment.pdf for detailed instructions on getting dev environment setup 

3. **Run with Docker Compose**
   ```bash
   docker-compose up
   ```

4. **Access the application**
   
   Open your browser and navigate to:
   ```
   http://localhost:5173
   ```
---

## 📱 Mobile Strategy

DreamTrack follows a **mobile-first design approach**, prioritizing core features for mobile devices where our target users (students and employers) are most active. The development strategy is:

1. **Start Small** - Design and implement UI optimized for mobile screens
2. **Progressive Enhancement** - Expand layouts and interactions for tablets and desktops
3. **Responsive Design** - Ensure consistent experience across all device types
4. **Accessibility** - Maintain usability regardless of device or screen size

This approach ensures efficient access to all major functionalities—authentication, application tracking, and communication—on any device.

---

## 📅 Project Timeline

| Release | Version | Milestone | Date |
|---------|---------|-----------|------|
| Foundation | v0.1 | Project setup, repository, proposal | Oct 3, 2025 |
| Design & Planning | v0.2 | UI mockups, user flows, database schema | Oct 24, 2025 |
| Infrastructure | v0.3 | Docker setup, dev environment, basic auth | Nov 7, 2025 |
| **MVP** | **v1.0** | Core features, 3 user roles, mobile compatible | **Nov 18, 2025** |
| Schema Finalization | v1.1 | Production DB schema, seeding scripts | Nov 21, 2025 |
| **Final Release** | **v2.0** | Advanced features, full functionality | **Dec 5, 2025** |

---

## 👥 User Roles

### 1. Job Seeker
- Create and manage job applications
- Track application status through the hiring pipeline
- Upload and manage documents (CV, cover letters)
- Communicate with potential employers
- View job listings and recommendations

### 2. Employer
- Post job opportunities
- Manage applicant pipeline (drag-and-drop)
- Rate and rank candidates
- Search for potential employees
- View analytics on hiring activity

### 3. Administrator
- Full platform oversight
- User management (add/remove/modify)
- Monitor system health and errors
- Control platform settings
- Broadcast announcements
- Review feedback and analytics

---

## 🤝 Contributing

This is a university course project for SENG 513 at the University of Calgary. Contributions are limited to team members.

### Development Workflow
1. Create a feature branch from `main`
2. Make your changes and commit with descriptive messages
3. Push to GitLab and create a merge request
4. Wait for code review and approval
5. Merge into `main` after approval

---

## 📄 License

This project is developed as part of SENG 513 coursework at the University of Calgary.

---

## 📞 Support

For questions or issues:
- Create an issue in the GitLab repository
- Contact the development team

---

