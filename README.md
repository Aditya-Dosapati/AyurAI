# AyurAI Wellness

**AyurAI Wellness** is a modern, holistic health assessment tool powered by Ayurvedic wisdom. It helps users discover their unique body constitution (Prakriti)—Vata, Pitta, or Kapha—through an interactive, AI-enhanced assessment interface.

## 🚀 Features

-   **Interactive Assessment**: A multi-step form to analyze physical and lifestyle traits.
-   **Ayurvedic Intelligence**: Logic to determine dominant Doshas (currently connects to a Google backend).
-   **Premium UI/UX**: Built with a calm, nature-inspired aesthetic using Earth, Saffron, and Beige tones.
-   **Responsive Design**: Fully optimized for desktop and mobile experiences.

## 🛠️ Technology Stack

-   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
-   **Language**: TypeScript
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first configuration)
-   **Icons**: Lucide React
-   **Backend**: Serverless API Routes + Google Apps Script (as a lightweight database)

## ⚙️ Getting Started

### 1. Installation

```bash
# Install dependencies
npm install
```

### 2. Environment Setup

This project uses Google Sheets as a database. You need to set up a Google Apps Script to handle form submissions.

👉 **[Read the Google Apps Script Setup Guide](./GOOGLE_APPS_SCRIPT_SETUP.md)** to configure your backend.

Create a `.env.local` file in the root directory and add your script URL:

```bash
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

### 3. Running the App

```bash
npm run dev
# Open http://localhost:3000
```

## 📂 Project Structure

-   `src/app`: Application routes and pages.
    -   `page.tsx`: The main landing page.
    -   `assessment/page.tsx`: The dedicated assessment form page.
-   `src/components`: Reusable UI components (Buttons, Forms).
-   `src/lib`: Utility functions and API integrations.
-   `src/features`: (Planned) Modular feature architecture.

## 📝 License

This project is private property.
