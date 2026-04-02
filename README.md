# Aether-Health 🩺

An elite, AI-powered health monitoring and management platform. Aether-Health analyzes medical reports, provides tracking for daily health metrics, suggests personalized diet/workout plans, and features an intelligent clinical health assistant to keep you on top of your well-being.

## 🌟 Key Features

- **📄 Medical Report Analysis**: Upload PDF reports (e.g., blood work) and let Gemini AI extract vital nutrient levels, identify health gaps, and provide actionable clinical insights.
- **📊 Daily Health Tracker**: Visual progress of daily goals including hydration, sleep, stress levels, and an AI-driven tasks timeline.
- **🥗 Diet & Workout Planner**: Receive highly personalized meal and routine recommendations based on your current health status and report analysis.
- **🤖 Clinical Health Assistant**: A context-aware conversational AI that proactively gives insights, flags missing metrics, and provides quick clinical suggestions.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI & Styling**: [React](https://reactjs.org/), [Tailwind CSS](https://tailwindcss.com/)
- **AI Integration**: [Google Generative AI](https://ai.google.dev/) (Gemini 2.5 Flash / 3.5 Flash)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- A Google Gemini API Key

### Installation

1. **Clone the repository:**
   `ash
   git clone https://github.com/Aakashcchauhan/Aether-Health.git
   cd Aether-Health/frondend
   `

2. **Install dependencies:**
   `ash
   npm install
   `

3. **Set up Environment Variables:**
   Create a \.env.local\ file in the \rondend\ directory and add your Gemini API key:
   `env
   GEMINI_API_KEY=your_gemini_api_key_here
   `

4. **Run the development server:**
   `ash
   npm run dev
   `

5. **Open the app:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

- \/frondend/app\: Core Next.js App Router pages and API routes (including \analyze-report\ and \assistant\ routes).
- \/frondend/components\: Reusable UI components like the \DailyTracker\, \HealthAssistantModal\, and navigation.
- \/frondend/public\: Static assets.

