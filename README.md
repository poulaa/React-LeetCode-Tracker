# 📘 LeetCode Tracker – Performance Dashboard

**Role:** Frontend Engineer  
**Project Overview:** A specialized data visualization platform designed to help developers track, analyze, and visualize their algorithmic progress. Built with a focus on high-performance state management and dynamic UI rendering.

## 🚀 Frontend Architecture (Core Focus)
The interface is engineered for a seamless user experience, prioritizing data clarity and responsive performance.

* **Framework:** React (Component-based UI architecture)
* **Data Visualization:** **Recharts** (Custom-tuned charts for visualizing solved problem distributions)
* **State & Logic:** Utilized **React Hooks** for efficient lifecycle management and data synchronization.
* **Styling:** Responsive layout built with **Bootstrap** and custom CSS to ensure usability across all devices.
* **API Integration:** Managed complex data fetching and error handling via **Axios**.

## 🛠️ Supporting Infrastructure
* **Backend:** Node.js & Express.js (RESTful API development)
* **Database:** MongoDB (Schema design for user-specific problem tracking)
* **Authentication:** Secure Google OAuth integration using **Passport.js**
* **Session Management:** Persistent login states via connect-mongo and session-based storage.

## 💡 Key Engineering Challenges
* **Dynamic Data Rendering:** Optimized re-rendering logic to ensure that charts update instantly as users mark problems as "Solved."
* **Complex UI Layouts:** Engineered a dashboard that maintains visual hierarchy while displaying multiple data streams (charts, tables, and statistics).
* **Secure Data Flow:** Implemented client-side logic to handle secure session persistence and protected route access.

## 📂 How to Run
1. Clone the repository.
2. Run `npm install` in both the `/client` and `/server` directories.
3. Add your `.env` variables (Google Client IDs).
4. Run `npm start`.
