# 🏥 Curelex - Intelligent & Seamless Healthcare Platform

Curelex is a premium, modern digital healthcare ecosystem designed to bridge the gap between patients and medical professionals. Built with a focus on security, high-performance UI, and seamless user experience, it features futuristic 3D biometric visuals and a comprehensive health management dashboard.

![Curelex Header](public/logo.png)

## 🚀 Key Features

- **Futuristic Hero UI:** Integration of 3D biometric visuals with real-time scanning simulations.
- **Premium Patient Dashboard:** Interactive timeline for medical history, prescription tracking, and symptom monitoring.
- **Secure Authentication:** Dual authentication system for Patients and Doctors with protected routes.
- **Glassmorphism Design:** Modern UI components using Tailwind CSS and Framer Motion for smooth transitions.
- **Responsive Layout:** Fully optimized for Mobile, Tablet, and Desktop screens.
- **Interactive Forms:** Multi-step registration with Aadhaar verification and emergency contact integration.

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite)
- **Styling:** Tailwind CSS (Custom Design System)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router DOM v6

## 📂 Project Structure

```text
curelex-healthcare/
├── public/                 # Static assets (Logos, 3D Images)
│   ├── logo.png            # Curelex Official Logo
│   └── hero-heart.jpg      # Futuristic Heart AI Visual
├── src/
│   ├── components/         # Reusable UI Components
│   │   ├── Navbar.jsx      # Dynamic navigation with brand theme
│   │   └── Footer.jsx      # Professional multi-column footer
│   ├── layouts/
│   │   └── DashboardLayout.jsx # Premium Sidebar & Layout for Auth Users
│   ├── pages/              # Main Application Screens
│   │   ├── Home.jsx        # Advanced Landing Page with 3D Visuals
│   │   ├── About.jsx       # Company Journey & Core Values
│   │   ├── Contact.jsx     # Glassmorphic Contact form & Live Chat mock
│   │   ├── PatientSignin.jsx # Secure login with Auth Token simulation
│   │   ├── PatientSignup.jsx # Multi-field registration form
│   │   ├── ForgotPassword.jsx # Multi-step recovery flow
│   │   └── PatientDashboard.jsx # Post-login health management UI
│   ├── App.jsx             # Route definitions and Protected Routes
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles and Tailwind directives
├── tailwind.config.js      # Custom Curelex Color Palette & 3D Shadows
└── package.json            # Dependencies and Scripts
