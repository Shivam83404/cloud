# ☁️ CloudWise – Smart Cloud Cost & Service Model Advisor

**CloudWise is a workload-based cloud advisor for service recommendations, infrastructure cost estimation, and scaling analysis.**

CloudWise is a cloud decision-support platform developed for ABES Cloud Hackathon 2026 – Problem 2. It helps users select suitable cloud service models and estimate infrastructure costs based on their workload requirements.

It compares IaaS, PaaS, SaaS, and On-Premise solutions while providing cost analysis, auto-scaling simulation, break-even analysis, and scenario management.

**CloudWise – Make Smarter Cloud Decisions.**

---

## 👨‍💻 1. Project Information

| Field | Details |
|---|---|
| Student Name | Shivam |
| Roll Number | 2500320101077 |
| Personal Variant | 77 |
| Section | CSE-32 |
| College | ABES Engineering College |
| Department | Computer Science and Engineering |
| Hackathon | ABES Cloud Hackathon 2026 |
| Problem Statement | Problem 2 – CloudWise |
| Project Type | Individual Project |

## 🌐 2. Live Deployment and Repository

**Live Application:**

https://cloud-delta-sepia.vercel.app

**GitHub Repository:**

https://github.com/Shivam83404/cloud

**Official Health Endpoint:**

https://cloud-delta-sepia.vercel.app/health

**Demo Video:**

[▶ Watch CloudWise Dashboard Demo](https://drive.google.com/file/d/1AzFFrPuyzdze4Opwl9TZ6uWDsTJLPeV7/view?usp=drivesdk)

**Architecture Diagram (PDF):**

[📄 View CloudWise System Architecture](https://drive.google.com/file/d/1kdkVVUo2brL4F9NXbXsVHLVOp91T3-bm/view?usp=drivesdk)

---

## 🚀 3. Key Features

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
- Considers workload characteristics and infrastructure needs.

### 3. Cloud Cost Calculator

Compares five infrastructure options:

- On-Demand IaaS
- Reserved IaaS
- PaaS
- SaaS
- On-Premise

### 4. Cost Breakdown

Displays separate estimated costs for:

- Compute
- Storage
- Data transfer

### 5. Break-Even Analysis

- Compares cumulative infrastructure costs over 36 months.
- Helps understand long-term cost differences between cloud and on-premise solutions.
- Estimates the point at which on-premise infrastructure may become more economical.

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

---

## 🛠️ 4. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16.5.3 | Frontend and API routes |
| React.js | User interface |
| JavaScript | Application logic |
| CSS | Styling |
| Supabase | Cloud database |
| PostgreSQL | Scenario data storage |
| Lucide React | Icons |
| Vercel | Hosting and deployment |
| Git | Version control |
| GitHub | Source code repository |

---

## ☁️ 5. Cloud Pricing Configuration

CloudWise uses the fictional ABES Hackathon rate card for infrastructure cost estimation.

### IaaS Configuration

| Instance | vCPU | RAM | Capacity | Price |
|---|---:|---:|---:|---:|
| Small | 2 | 4 GB | 100 req/s | ₹4/hour |
| Medium | 4 | 8 GB | 200 req/s | ₹8/hour |
| Large | 8 | 16 GB | 400 req/s | ₹16/hour |

**Reserved IaaS:** 40% discount on the applicable IaaS hourly rate, billed for all 720 hours per month.

### Other Cloud Services

| Service | Configuration | Price |
|---|---|---:|
| PaaS | 150 req/s per instance | ₹6/hour |
| SaaS | Per user | ₹150/month |
| Storage | Per GB | ₹2/month |
| Data Transfer | Per GB | ₹5 |
| On-Premise Server | One-time cost | ₹2,40,000 |
| On-Premise Maintenance | Monthly | ₹3,000 |

### System Configuration

| Parameter | Value |
|---|---:|
| Target Utilisation | 70% |
| Minimum Instances | 1 |
| Scale-Up Delay | 1 hour |
| Monthly Billing Hours | 720 |
| On-Premise Amortisation | 36 months |

### Instance Calculation

The required number of instances is calculated using:

```text
Required Instances =
Ceiling(
  Requests Per Second /
  (Instance Capacity × Target Utilisation)
)
```

The minimum number of instances is always one.

A one-hour scale-up delay is considered in the elasticity simulation. Newly required instances become available from the next hour.

All prices and parameters represent the fictional ABES Hackathon rate card and are not actual market prices.

---

## 📁 6. Project Structure

```text
cloudwise/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── estimate/
│   │   │   │   └── route.js
│   │   │   ├── health/
│   │   │   │   └── route.js
│   │   │   └── scenarios/
│   │   │       └── route.js
│   │   │
│   │   ├── about/
│   │   ├── cost/
│   │   ├── scaling/
│   │   ├── settings/
│   │   ├── workload/
│   │   ├── scenarios/
│   │   ├── scenario/
│   │   │   └── [id]/
│   │   ├── how-we-decide/
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── globals.css
│   │
│   └── lib/
│       ├── calculator.js
│       ├── config.js
│       └── supabase.js
│
├── public/
├── .env.example
├── package.json
└── README.md
```

*Note: This is a representative project structure. Additional files and folders may exist in the repository.*

---

## ⚙️ 7. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/Shivam83404/cloud.git
cd cloud
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env.local` file in the project root directory.

Add the following Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your actual Supabase project credentials.

**Important:** Never upload `.env.local` or private credentials to GitHub.

### Step 4: Run the Development Server

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

### Step 5: Create a Production Build

```bash
npm run build
```

---

## 🔐 8. Environment Variables

The `.env.example` file contains only environment variable names and empty values.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Actual credentials must be configured separately in `.env.local` and Vercel environment settings.

No secret values should be committed to the public repository.

---

## 🗄️ 9. Database

CloudWise uses Supabase PostgreSQL to store saved workload scenarios.

The scenarios table stores:

- Scenario ID
- Scenario Name
- Workload Configuration
- Calculation Results
- Creation Timestamp

Each saved scenario has a unique ID that can be used to open its individual page.

**Security Note:** The current database policies are configured for demonstration purposes. Only use non-sensitive test data. Production deployment should use authentication and user-specific Row Level Security (RLS) policies.

---

## 🔌 10. API Documentation

CloudWise provides REST API endpoints for workload estimation, scenario management, and health monitoring.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/estimate` | Calculates workload recommendations and costs |
| GET | `/api/scenarios` | Retrieves saved scenarios |
| POST | `/api/scenarios` | Saves a new workload scenario |
| GET | `/api/health` | Checks backend API health |
| GET | `/health` | Official hackathon health verification |

### 1. Estimate API

**Method:** POST

**Endpoint:**

```text
/api/estimate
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

**Method:** GET

**Endpoint:**

```text
/api/health
```

**Production URL:**

```text
https://cloud-delta-sepia.vercel.app/api/health
```

Returns backend health information and project identification details.

### 3. Official Hackathon Health Endpoint

**Method:** GET

**Endpoint:**

```text
/health
```

**Production URL:**

```text
https://cloud-delta-sepia.vercel.app/health
```

The endpoint returns project health and identification information required for hackathon verification.

**Example Response:**

```json
{
  "status": "OK",
  "message": "CloudWise backend is healthy",
  "roll_no": "2500320101077",
  "personal_variant": "77",
  "problem": 2,
  "commit": "d4b5296"
}
```

### 4. Scenario API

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

---

## 🏗️ 11. Application Architecture

CloudWise follows a modular Next.js application architecture.

### System Architecture Diagram

The system architecture diagram includes the frontend, backend, decision engine, database, deployment workflow, communication flow, and cloud service selection rationale.

**Architecture Diagram (PDF):**

[📄 View CloudWise System Architecture](https://drive.google.com/file/d/1kdkVVUo2brL4F9NXbXsVHLVOp91T3-bm/view?usp=drivesdk)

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
Developer
  |
  v
Git Repository
  |
  v
GitHub Repository
  |
  v
Vercel Deployment
  |
  v
Production Next.js Application
  |
  +------> Frontend
  |
  +------> API Routes
  |
  +------> Supabase PostgreSQL
```

---

## ☁️ 12. Cloud Service Selection – Why These Services?

### Vercel

- Hosts the Next.js frontend and API routes.
- Supports serverless deployment.
- Provides GitHub integration.
- Suitable for student project deployment.

### Next.js

- Combines frontend and API routes in one application.
- Supports structured routing.
- Reduces deployment complexity.
- Provides a unified development environment.

### Supabase PostgreSQL

- Managed relational database.
- Persistent scenario storage.
- Structured data management.
- Provides database functionality for the application.

### GitHub

- Public source code repository.
- Version control and commit history.
- Code traceability.
- Supports the deployment workflow.

### React

- Component-based user interface.
- Reusable dashboard components.
- Interactive user experience.

---

## 🌐 13. Deployment

CloudWise is deployed using Vercel with Supabase as its database service.

### Deployment Workflow

1. Push the project source code to GitHub.
2. Connect the GitHub repository to Vercel.
3. Configure the required Supabase environment variables in Vercel.
4. Deploy the Next.js application.
5. Verify the production application and API endpoints.

### Production Links

**Application:**

https://cloud-delta-sepia.vercel.app

**GitHub:**

https://github.com/Shivam83404/cloud

**Health Verification:**

https://cloud-delta-sepia.vercel.app/health

---

## 💰 14. Cost and Zero-Cost Deployment Considerations

CloudWise is designed as a cloud decision-support application using student-friendly hosting and database services.

- Vercel is used for application hosting.
- Supabase is used for persistent scenario storage.
- GitHub is used for source code management.
- Environment variables are used for application configuration.
- The project uses applicable free-tier services and limits.

CloudWise estimates infrastructure costs using the fictional ABES rate card. It does not directly provision or manage infrastructure on external cloud providers.

Actual hosting and database costs depend on platform usage, selected plans, and free-tier limits. Free-tier availability does not guarantee zero cost if usage limits are exceeded.

---

## 📈 15. Scalability – 800 Concurrent Users

CloudWise is designed with scalability considerations in mind.

The application separates frontend functionality, backend API routes, workload calculations, and database operations.

Potential scalability measures include:

- Efficient API request handling.
- Database query optimisation.
- Caching frequently accessed information where appropriate.
- Performance monitoring.
- Suitable hosting and database capacity.
- Rate limiting and access controls.

The project uses 800 concurrent users as a scalability design target. Actual support for 800 concurrent users must be verified through load testing and performance monitoring. This target should not be treated as a tested result unless testing has been completed.

---

## 🎯 16. Project Objective

The primary objective of CloudWise is to simplify cloud adoption decisions by helping users understand infrastructure requirements, compare cloud service models, estimate costs, and analyse scaling behaviour.

It aims to make cloud planning more understandable, transparent, and cost-effective through workload-based recommendations and infrastructure cost simulations.

---

## 🤖 17. AI Tools Declaration

AI-assisted tools were used for learning, debugging, documentation, and development assistance.

All project features, implementation decisions, and submitted work should be reviewed and understood by the developer. The actual tools used should be declared accurately in the hackathon submission.

---

## 👨‍💻 18. Individual Work Declaration

This project is submitted as an individual academic hackathon project.

**Developer:** Shivam

**Roll Number:** 2500320101077

The submitted implementation and contributions are the developer's own work. External libraries, frameworks, and development assistance are acknowledged through the project documentation and dependencies.

---

## 🏆 19. Developed For

**ABES Cloud Hackathon 2026**

**Problem Statement:** Problem 2 – CloudWise: Smart Cloud Cost & Service Model Advisor

**Project:** CloudWise – Smart Cloud Cost & Service Model Advisor

---

**CloudWise – Make Smarter Cloud Decisions.**