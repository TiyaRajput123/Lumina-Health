# Lumina Health - Mini Healthcare Support Web App 💙

Lumina Health is a conceptual, modern, and highly responsive web application designed to act as a frontline support portal for healthcare NGOs, clinics, or volunteer networks. It provides immediate, AI-driven guidance to users based on their symptoms.

**Live Link:** https://lumina-health-n9imans65-tiya-rajputs-projects.vercel.app/

## 🚀 Key Features
- **Modern Premium UI:** Utilizing a glassmorphism design system, smooth blur animations, and fluid typography.
- **Smart Health Form:** Users (patients/volunteers) can submit their concerns. The system immediately provides context-aware guidance based on keywords inside their message.
- **AI Auto-response Chatbot:** A built-in floating assistant that answers frequently asked questions regarding common symptoms (e.g. fever, headache).
- **Graceful Fallback:** Submissions try to hit the Express backend. If offline, the app seamlessly falls back to `localStorage` – ideal for environments with spotty internet connections.
- **Emergency Button:** Fixed quick-dial button for critical situations.

## 🛠️ Tech Stack
- **Frontend:** Vanilla HTML5, CSS3 (Custom Variables, Flexbox/Grid, Glassmorphism, Animations), Vanilla JavaScript.
- **Backend:** Node.js, Express.js, CORS.
- **Database:** Local JSON File (`submissions.json`) for concept demonstration.

## 🌍 The Social Use-Case
Designed with NGOs in mind, this app can act as a **digital triage system**. In under-resourced areas, patients can report generic symptoms to a centralized form. The AI instantly provides preliminary advice (e.g., "stay hydrated", "isolate") while saving their details for medical volunteers to review and follow up sequentially. It reduces panic and efficiently delegates responses.

## ⚡ Setup & Installation

### Option 1: Frontend Only (No Installation)
Just open `frontend/index.html` in any modern web browser. 
*(Note: It will gracefully fall back to saving data in LocalStorage).*

### Option 2: Fullstack Development
Ensure you have [Node.js](https://nodejs.org) installed.

1. Navigate to the `backend` folder:
    ```bash
    cd backend
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Run the development server:
    ```bash
    npm run dev
    ```
    *The server will start on `http://localhost:5000`.*
4. Open `frontend/index.html` using a Live Server extension or just double-click it.

## ☁️ Deployment Strategy

**Frontend (Vercel / Netlify)**
1. Drag and drop the `frontend` folder into Netlify Drop, or push the repository to GitHub and connect it to Vercel/Netlify.
2. In `frontend/script.js`, change the `fetch` URL from `http://localhost:5000` to your actual deployed backend URL.

**Backend (Render / Railway)**
1. Push the repository to GitHub.
2. Create a new Web Service on Render and point it to the `backend` folder.
3. Add the build command `npm install` and start command `npm start`.

---
*Created as a Concept Demonstration.*
