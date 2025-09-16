Job Portal with Skill Matching

A modern, responsive Job Portal built with React, Tailwind CSS, and TypeScript.
The platform allows Job Seekers to create profiles, upload CVs, and apply for jobs, while Employers can post jobs and view applicants. The system also includes a Skill Matching Engine to recommend jobs based on user skills.

🔗 Live Demo: 

🚀 Features

Responsive design across all devices

Role-based access with separate dashboards for Job Seekers and Employers

Skill Matching System to recommend jobs based on user skills and experience

Job management (Employers can post, edit, and manage job listings)

Application tracking for employers to view applicants and their CVs

Profile creation and CV upload for job seekers

Job search with filters (title, category, skills, location)

Modern, minimal, and professional UI

Secure authentication (JWT or Firebase, configurable)

🛠 Tech Stack

Frontend: React 18, TypeScript, Vite

Styling: Tailwind CSS

State Management: React Hooks / Context (Redux support planned)

Animations: Framer Motion (optional for micro-interactions)

Icons: Lucide React / Heroicons

Fonts: Inter (Google Fonts)

📁 Project Structure

job-portal/
├── public/          # Static assets
├── src/
│   ├── components/  # Reusable UI components
│   ├── pages/       # Application pages
│   ├── hooks/       # Custom hooks
│   ├── context/     # Global context (auth, roles, etc.)
│   ├── utils/       # Helper functions
│   ├── assets/      # Images, icons, etc.
│   ├── App.tsx      # Root component
│   └── main.tsx     # Entry point
├── package.json
├── tsconfig.json
└── tailwind.config.js
