# CivicAI – Citizen Development Intelligence

**AI-Assisted Civic Issue Reporting & Intelligence Platform**

CivicAI is a web-based civic issue reporting and intelligence platform designed to connect citizens with government authorities. It enables citizens to report local problems, track their requests, and access a transparent reporting experience through an interactive dashboard.

The platform uses AI-assisted issue analysis, location-based intelligence, severity assessment, and priority scoring to help organize civic complaints and support more efficient digital governance.

## Key Features

### Citizen Module
- Citizen registration and login.
- Submit civic complaints and report local problems.
- Location-based issue reporting.
- English voice-based issue input.
- AI-assisted issue classification.
- Severity analysis and priority score calculation.
- Track submitted complaints through My Reports.
- View report IDs and request statuses.

### Government Agent Module
- Government-agent registration and login.
- Dedicated government-agent dashboard.
- Access and review submitted civic complaints.
- View city-based civic reports.
- Monitor complaint information and request status.

### AI & Civic Intelligence
- Rule-based AI-assisted issue classification.
- Automatic identification of civic issue categories.
- Severity assessment.
- Priority score calculation.
- Duplicate issue analysis.
- Location-based civic intelligence.
- City-wise civic issue insights.
- Dashboard statistics and report summaries.

### Voice-Based Reporting
- English speech recognition.
- Browser-based voice input using the Web Speech API.
- Convert spoken civic complaints into text for reporting.

## 7 Core Modules

1. **Citizen Registration & Login** – Citizen account creation and authentication.
2. **Civic Issue Reporting** – Submit civic complaints with relevant details and location.
3. **AI Issue Classification** – Identify and categorize reported civic issues.
4. **Severity & Priority Analysis** – Assess issue severity and calculate priority scores.
5. **Location-Based Civic Intelligence** – Analyze and organize complaints using geographical information.
6. **Citizen Request Management & Tracking** – Track reports, report IDs, and complaint statuses.
7. **Voice-Based Issue Reporting** – Submit complaints using English voice input.

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- Flask
- Flask-CORS
- REST API

### AI & Intelligence
- Rule-based AI-assisted classification
- Google Gemini API integration
- Severity analysis
- Priority scoring
- Duplicate issue analysis
- Location-based analysis

### Database & Storage
- Supabase
- JSON-based citizen account storage
- CSV-based local data storage
- Supabase Storage for complaint evidence

### Voice Input
- Web Speech API
- English Speech Recognition

## Project Structure

```text
CivicAI/
│
├── backend.py
├── config.py
├── requirements.txt
├── pyproject.toml
├── README.md
├── .gitignore
│
├── routes/
│   ├── __init__.py
│   ├── auth_routes.py
│   ├── government_agent_routes.py
│   └── report_routes.py
│
├── services/
│   ├── __init__.py
│   ├── user_service.py
│   ├── ai_assessment.py
│   ├── issue_analysis.py
│   └── report_identity.py
│
└── frontend/
    ├── index.html
    ├── login.html
    ├── signup.html
    ├── dashboard.html
    ├── gov-agent-dashboard.html
    ├── government-agent-dashboard.html
    ├── government-agent-login.html
    ├── government-agent-signup.html
    ├── script.js
    └── style.css
```

## Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Yash23032006/CivicAI.git
cd CivicAI
```

### 2. Create a Virtual Environment

**Windows:**

```powershell
python -m venv venv
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following variables using your own API credentials:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
GEMINI_API_KEY=your_gemini_api_key
```


## How CivicAI Works

1. A citizen registers or logs into the platform.
2. The citizen identifies a civic problem, such as a pothole, garbage accumulation, or a damaged streetlight.
3. The complaint is submitted using text input or English voice input.
4. The system analyzes the complaint and identifies its category.
5. The system assesses severity and calculates a priority score.
6. The complaint is associated with its submitted location and relevant evidence.
7. A report ID is generated, and the request is stored.
8. Citizens can track their submitted complaints through My Reports.
9. Government agents can access civic complaint information through their dedicated dashboard.
10. The dashboard provides civic statistics and city-based insights.

## Project Objective

CivicAI aims to make civic grievance reporting more accessible, organized, and transparent by using AI-assisted analysis and digital infrastructure.

It bridges the gap between citizens and government authorities by providing a structured platform for reporting public issues and monitoring their progress.

## Note

CivicAI is a working prototype developed for AI-assisted civic issue reporting and digital governance.

Its classification, severity assessment, and priority scoring mechanisms are designed to assist with organizing civic complaints. They do not replace official government verification or decision-making.

## Project Information

**Project Name:** CivicAI – Citizen Development Intelligence

**Track:** AI for Digital Public Infrastructure & Governance

**Repository:** https://github.com/Yash23032006/CivicAI