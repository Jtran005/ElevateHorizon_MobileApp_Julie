# Elevate Horizon Connect App

## Author
Julie Tran

## Project Purpose
A user-friendly app for discovering and registering for local community events 

## Core features 
-Event browsing 
-Search and filter
-Event Registration
-Accessibility settings (text size, dark mode, sound)
-Manage event listings (add, edit, delete) and Loading & error states. 

## Tech Stack
- **Frontend:** React (Vite), React Router DOM, standard CSS
- **Backend / API:** Express JS, CORS, NODE.js JSON file persistence (`dataStore.js`)
- **Mobile Build:** Capacitor (Android Debug APK)

## Project Status 
Complete. (MVP ready for handover)

## How to Run Locally

### 1. Start the Express Backend

    cd backend
    npm install
    npm start

The API runs at http://localhost:3000 (e.g. http://localhost:3000/api/events).

### 2. Run Backend API Tests
With the backend server running in one terminal, open a second terminal and run:

    cd backend
    npm test

### 3. Start the React Frontend

    cd frontend
    npm install
    npm run dev



Open http://localhost:5173 in your browser. Use Browser DevTools Responsive Design Mode (`Cmd + Option + I` then `Cmd + Shift + M`) to test mobile portrait and tablet landscape layouts.

### 4. Build the Android Debug APK (Capacitor)
Requires Java JDK 21, Android Studio + default SDK, and `ANDROID_HOME` configured:

    cd frontend
    npm run build
    npx cap sync android
    npx cap run android

Debug APK output path: `frontend/android/app/build/outputs/apk/debug/app-debug.apk`