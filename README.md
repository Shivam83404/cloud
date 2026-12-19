# ☁️ CloudWise – Smart Cloud Cost & Service Model Advisor

CloudWise is a cloud decision-support platform that helps users select suitable cloud service models and estimate infrastructure costs based on their workload requirements.

It compares IaaS, PaaS, SaaS, and On-Premise solutions while providing cost analysis, auto-scaling simulation, break-even analysis, and scenario management.

**CloudWise – Make Smarter Cloud Decisions.**

## 🌐 Live Deployment

**Live Application:** https://cloud-delta-sepia.vercel.app

**GitHub Repository:** https://github.com/Shivam83404/cloud

## 🚀 Key Features

### 1. Workload Analysis
- Enter the number of users.
- Configure storage and data transfer requirements.
- Analyse hourly traffic patterns.
- Specify OS-level control requirements.
- Specify whether data must remain on campus.

### 2. Smart Recommendations
- Recommends a suitable cloud service model.
- Suggests an appropriate deployment model.
- Provides explanations based on workload requirements.

### 3. Cloud Cost Calculator

Compares five infrastructure options:
- On-Demand IaaS
- Reserved IaaS
- PaaS
- SaaS
- On-Premise

### 4. Cost Breakdown
Displays separate costs for:
- Compute
- Storage
- Data transfer

### 5. Break-Even Analysis
- Compares cumulative infrastructure costs over 36 months.
- Helps understand long-term cost differences between cloud and on-premise solutions.

### 6. Auto-Scaling Simulator
- Simulates hourly instance requirements.
- Compares dynamic scaling with fixed provisioning.
- Calculates over-provisioning waste.
- Estimates cost savings.
- Identifies SLA breach hours caused by scale-up delay.

### 7. Scenario Management
- Saves workload scenarios using Supabase.
- Stores workload configurations and calculation results.
- Provides unique IDs for individual scenarios.

### 8. Scenario Comparison
- Compares two saved scenarios side by side.
- Helps analyse differences in workload requirements and estimated costs.

### 9. Shareable Scenarios
- Provides individual scenario pages using unique IDs.
- Allows scenarios to be opened through their respective URLs.

### 10. PDF Export
- Allows users to export cost analysis reports as PDF documents.

### 11. Global Dashboard Search
- Search dashboard pages and application features.
- Quickly navigate to workload, cost, scaling, scenarios, and other sections.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend and API routes |
| React.js | User interface |
| JavaScript | Application logic |
| CSS | Styling |
| Supabase | Cloud database |
| PostgreSQL | Scenario data storage |
| Lucide React | Icons |
| Vercel | Deployment |
| GitHub | Version control |

## ☁️ Cloud Pricing Configuration

CloudWise uses the following pricing assumptions for infrastructure cost estimation.

| Resource | Configuration | Price |
|---|---|---:|
| IaaS Small | 2 vCPU, 4 GB RAM | ₹4/hour |
| IaaS Medium | 4 vCPU, 8 GB RAM | ₹8/hour |
| IaaS Large | 8 vCPU, 16 GB RAM | ₹16/hour |
| Reserved IaaS | Reserved pricing | 40% discount |
| PaaS | Per instance | ₹6/hour |
| SaaS | Per user | ₹150/month |
| Storage | Per GB | ₹2/month |
| Data Transfer | Per GB | ₹5 |
| On-Premise Server | One-time server cost | ₹2,40,000 |
| On-Premise Maintenance | Monthly | ₹3,000 |

### System Configuration

| Parameter | Value |
|---|---:|
| Target Utilisation | 70% |
| Minimum Instances | 1 |
| Scale-Up Delay | 1 hour |
| Monthly Billing Hours | 720 |
| On-Premise Amortisation | 36 months |

These values represent the pricing and simulation assumptions used by the CloudWise decision-support engine.

## 📁 Project Structure

```text
cloudwise/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── estimate/
│   │   │   │   └── route.js
│   │   │   ├── health/
│   │   │   │   └── route.js
│   │   │   └── scenarios/
│   │   │       └── route.js
│   │   ├── about/
│   │   ├── cost/
│   │   ├── scaling/
│   │   ├── settings/
│   │   ├── workload/
│   │   ├── scenarios/
│   │   ├── scenario/
│   │   │   └── [id]/
│   │   └── page.js
│   ├── lib/
│   │   ├── calculator.js
│   │   ├── config.js
│   │   └── supabase.js
│   └── ...
├── public/
├── .env.local
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shivam83404/cloud.git
cd cloud
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root directory.

Add the following Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your actual Supabase project credentials.

**Important:** Never upload `.env.local` or private credentials to GitHub.

### 4. Run the Development Server

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

### 5. Create a Production Build

```bash
npm run build
```

## 🗄️ Database

CloudWise uses Supabase PostgreSQL to store saved workload scenarios.

The scenarios table stores:

- Scenario ID
- Scenario Name
- Workload Configuration
- Calculation Results
- Creation Timestamp

Each saved scenario has a unique ID that can be used to open its individual page.

**Security Note:** The current database policies are configured for demonstration purposes. Only use non-sensitive test data. Production deployment should use authentication and user-specific Row Level Security (RLS) policies.

## 🔌 API Documentation

CloudWise provides REST API endpoints for workload estimation, scenario management, and backend health monitoring.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/estimate` | Calculates workload recommendations and costs |
| GET | `/api/scenarios` | Retrieves saved scenarios |
| POST | `/api/scenarios` | Saves a new scenario |
| GET | `/api/health` | Checks backend API health |

### 1. Estimate API

**Endpoint:**

```text
POST /api/estimate
```

**Production URL:**

```text
https://cloud-delta-sepia.vercel.app/api/estimate
```

**Example Request:**

```json
{
  "users": 800,
  "storage": 100,
  "dataOut": 50,
  "osControl": "No",
  "campusData": "No",
  "traffic": [
    20, 15, 10, 10, 10, 15,
    30, 60, 100, 150, 180, 200,
    180, 160, 140, 120, 100, 80,
    60, 50, 40, 30, 25, 20
  ]
}
```

The API returns a JSON response containing:

- Workload recommendation
- Deployment model recommendation
- Cost estimates for supported service models
- Compute cost
- Storage cost
- Data-transfer cost
- Total estimated monthly cost

### 2. Health API

**Endpoint:**

```text
GET /api/health
```

**Production URL:**

```text
https://cloud-delta-sepia.vercel.app/api/health
```

The health endpoint returns backend status and project identification information.

### 3. Scenario API

**GET**

```text
/api/scenarios
```

Retrieves saved workload scenarios.

**POST**

```text
/api/scenarios
```

Saves a new workload scenario to the Supabase database.

## 🏗️ Application Architecture

CloudWise follows a modular Next.js application architecture.

### Frontend Architecture

```text
User
  |
  v
Next.js Dashboard
  |
  v
Workload Input
  |
  v
Recommendation Engine
  |
  v
Cost Calculator
  |
  v
Results Dashboard
```

### Backend Architecture

```text
Next.js Frontend
       |
       v
Next.js API Routes
       |
       v
Workload Calculation Logic
       |
       v
Recommendation and Cost Results
       |
       v
Supabase PostgreSQL
       |
       v
Saved Scenarios
```

### Deployment Architecture

```text
GitHub Repository
       |
       v
Vercel Deployment
       |
       v
Next.js Application
       |
       +------> API Routes
       |
       +------> Supabase PostgreSQL
```

## 🌐 Deployment

CloudWise is deployed using Vercel with Supabase as its database service.

Deployment workflow:

1. Push the project source code to GitHub.
2. Connect the GitHub repository to Vercel.
3. Configure the required Supabase environment variables in Vercel.
4. Deploy the Next.js application.
5. Verify the production application and API endpoints.

**Production Application:**

https://cloud-delta-sepia.vercel.app

## 🎯 Project Objective

The primary objective of CloudWise is to simplify cloud adoption decisions by helping users understand infrastructure requirements, compare cloud service models, estimate costs, and analyse scaling behaviour.

It aims to make cloud planning more understandable, transparent, and cost-effective through workload-based recommendations and infrastructure cost simulations.

## 👨‍💻 Developed For

**ABES Cloud Hackathon 2026**

**Problem Statement:** CloudWise – Service Model and Cost Advisor

**Project:** CloudWise – Smart Cloud Cost & Service Model Advisor

---

*CloudWise – Make Smarter Cloud Decisions.*
