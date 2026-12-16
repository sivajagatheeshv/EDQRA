# EDQRA — Education & Career Intelligence Platform

EDQRA is an AI-powered education and career intelligence platform designed to help students understand their academic strengths, evaluate career opportunities, assess their readiness, and make informed decisions about their future.

## Features

### 1. Education Guidance
- Explore educational pathways.
- Discover relevant skills and learning opportunities.
- Save education profiles.

### 2. Career Intelligence
- Explore potential career paths.
- Understand career requirements.
- Identify relevant skills and development areas.
- Save career profiles.

### 3. Readiness Assessment
- Interactive adaptive assessments.
- Automated scoring and results.
- Category-wise performance analysis.
- Identification of strengths and improvement areas.

### 4. EDQRA Decision Matrix
- Compare multiple education and career pathways.
- Evaluate readiness and skill gaps.
- Understand pathway trade-offs.
- Explore improvement roadmaps.
- Support informed decision-making.

### 5. Personal Dashboard
- Access saved education and career information.
- Review assessment information.
- View personal progress.

### 6. AI Integration
- Google Gemini API integration.
- AI-powered assessment and career guidance.
- Intelligent explanations and recommendations.
- Fallback functionality when AI services are unavailable.

### 7. User Experience
- User authentication.
- Dark and light themes.
- Responsive interface.
- Staggered content animations.

## Technology Stack

**Frontend**
- React 19
- Vite
- React Router

**Backend**
- Node.js
- Express.js
- SQLite
- better-sqlite3
- JSON Web Tokens
- bcryptjs

**Artificial Intelligence**
- Google Gemini API
- @google/genai

## Project Structure

```text
EDQRA/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── .gitignore
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd EDQRA
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.8-flash
```

Replace the placeholder with your own Gemini API key.

**Important:** Never upload your `.env` file or expose your API key publicly.

### 5. Start the Backend

From the `server` directory:

```bash
npm run dev
```

### 6. Start the Frontend

From the `client` directory:

```bash
npm run dev
```

Open the local development URL displayed by Vite in your browser.

## Production Build

To build the frontend:

```bash
cd client
npm run build
```

## Security

- Environment variables are excluded from Git tracking.
- Database files are excluded from Git tracking.
- Node modules and generated build files are excluded.
- API credentials should remain private.

## Project Purpose

EDQRA aims to bring education guidance, career exploration, skill assessment, and structured decision-making together in one platform.

Rather than simply presenting career suggestions, EDQRA helps students understand their current readiness, identify development areas, and compare possible pathways.

---

**EDQRA — Make Informed Decisions. Build Your Future.**
