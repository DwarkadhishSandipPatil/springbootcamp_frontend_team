
# Student Placement Portal – Frontend Documentation

## 1. Dashboard Layout

File: src/student-dashboard/components/DashboardLayout.jsx

Purpose:
Provides the main layout of the Student Placement Portal.

Features:
- Left sidebar navigation
- Student dashboard header
- Student profile display
- Placement support section
- Nested page rendering using React Router Outlet

Sidebar menu:
- Overview
- My Profile
- My Skills
- Find Jobs
- Applications
- Saved Jobs
- Skill Gap

## 2. Dashboard Styling

File: src/student-dashboard/styles/dashboard.css

Purpose:
Provides the visual design of the student dashboard.

Design:
- Primary color: Blue
- Background: Light blue
- Cards and panels: White
- Text: Dark blue and grey
- Responsive layout for mobile devices

## 3. Navigation

React Router NavLink is used for sidebar navigation.
The Outlet component renders the selected dashboard page.

## 4. Student Overview Page

File: src/student-dashboard/pages/Overview.jsx

Purpose:
Displays the main student dashboard after login.

Features:
1. Student welcome message
2. Student course and year information
3. Available jobs statistics
4. Total job applications
5. Shortlisted applications
6. Upcoming interviews
7. Profile completion progress
8. Recent application table
9. Recommended placement opportunities

Data:
Currently uses sample frontend data.
Backend integration will be completed after confirming
the Spring Boot API endpoints.

Styling:
Uses the blue-and-white dashboard theme from
src/student-dashboard/styles/dashboard.css.

## 5. My Profile Page

File: src/student-dashboard/pages/Profile.jsx

Purpose:
Allows students to view and edit their personal
and academic details.

Personal information:
- First name
- Last name
- Email address
- Phone number
- Address
- LinkedIn profile

Academic information:
- Enrollment number
- Course
- Department
- Academic year
- Graduation year
- CGPA

Resume:
- PDF file selection
- Maximum file size of 5 MB
- Displays selected resume filename

State management:
React useState manages profile form values
and the selected resume during the current session.

Important:
Profile changes and resume selection are currently
frontend demonstrations. Backend saving and resume
upload will be connected after the Spring Boot
API endpoints are confirmed.

## 6. My Skills Page

File: src/student-dashboard/pages/Skills.jsx

Purpose:
Allows students to manage their technical and
professional skills.

Features:
1. Add new skills.
2. Select a skill category.
3. Select proficiency level.
4. View all added skills.
5. Update proficiency levels.
6. Remove existing skills.
7. Display total skills.
8. Display advanced skills count.
9. Display the number of skill categories.

Skill categories:
- Programming
- Frontend
- Backend
- Database
- Tools
- Soft Skills
- Other

Proficiency levels:
- Beginner
- Intermediate
- Advanced

State management:
React useState manages the skills list and
form values during the current session.

Important:
This page currently uses frontend sample data.
Backend integration will be done after confirming
the Spring Boot skills API.

## 7. Find Jobs Page

File: src/student-dashboard/pages/Jobs.jsx

Purpose:
Allows students to explore available placement
opportunities and internships.

Features:
1. Search jobs by title.
2. Search jobs by company name.
3. Search jobs by required skills.
4. Filter by location.
5. Filter by job type.
6. Filter by job category.
7. View company and job information.
8. View salary/package information.
9. View required skills.
10. Save and unsave jobs.
11. Clear search filters.
12. Display empty search results.

Job information:
- Company name
- Job role
- Location
- Job type
- Package
- Category
- Experience requirement
- Description
- Required skills
- Application deadline

State management:
React useState stores search and filter values.
React useMemo filters the job list efficiently.

Important:
The jobs displayed currently use sample frontend data.
Saved jobs are held in local React state only.
Backend job search and saved-job functionality
will be integrated after confirming the API.

## 8. Job Details Page

### Purpose
The Job Details page provides complete information about a selected placement opportunity.

### Information displayed
- Company name
- Job role and location
- Employment type
- Salary package
- Job description
- Eligibility criteria
- Required technical and soft skills

### Functionalities
- Displays details using the job ID from the URL.
- Provides navigation back to the Find Jobs page.
- Displays an Apply Now button.
- Shows a message when the student clicks Apply Now.

### Technologies
- React
- React Router DOM
- JavaScript
- CSS

### Current limitation
Job information is currently sample frontend data. The application button is a placeholder and will be connected to the Spring Boot backend later.

## 9. Application Entry Point and Routing Setup

### Purpose
The main.jsx file is the entry point of the React application.

### Responsibilities
- Imports the main App component.
- Loads global CSS.
- Uses React StrictMode.
- Uses BrowserRouter to enable client-side navigation.

### Technology
- React
- React DOM
- React Router DOM
