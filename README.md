#  SeizureSense
**SeizureSense** is an AI-powered seizure monitoring and prediction platform built with **Next.js**, **TypeScript**, and **Firebase**.  
It enables early detection of epileptic seizures using EEG data visualization, anomaly detection algorithms, and user-friendly dashboards for patients and clinicians.

#  Features

-  **EEG Signal Visualization** – View and analyze EEG signals in real-time.
-  **AI/ML Integration** – Detect abnormal brainwave patterns indicating potential seizures.
-  **User Dashboard** – Personalized interface for patients to monitor seizure trends.
-  **Firebase Integration** – Secure backend for authentication, hosting, and database.
-  **Cloud Deployment** – Hosted seamlessly using Firebase Hosting.
-  **Modern UI** – Built with Tailwind CSS for a clean, responsive interface.

- # Tech Stack

| Layer | Technology | Purpose |
|-------|-------------|----------|
| **Frontend** | [Next.js](https://nextjs.org/) | React-based framework for fast, scalable UI |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Type safety and better developer experience |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Utility-first modern CSS styling |
| **Backend / Hosting** | [Firebase](https://firebase.google.com/) | Authentication, Firestore, and Hosting |
| **Build Tools** | PostCSS, Vite (via Next.js), tsconfig | Configuration and optimization |

# Folder Structure
seizuresense/
│
├── app/ # Next.js App Router pages
├── components/ # UI components (charts, cards, etc.)
├── public/ # Static assets
├── styles/ # Global Tailwind and CSS styles
├── utils/ # Helper functions and Firebase configs
│
├── next.config.ts # Next.js configuration
├── tailwind.config.ts # Tailwind configuration
├── tsconfig.json # TypeScript configuration
├── apphosting.yaml # Firebase Hosting configuration
└── package.json # Project dependencies

# Installation & Setup
 1. Clone the Repository
```bash
git clone https://github.com/Prachibhushan13/seizuresense.git
cd seizuresense

npm install
# or
yarn install

Create a Firebase project in the Firebase Console
 and add your credentials in a .env.local file:

NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

npm run dev
