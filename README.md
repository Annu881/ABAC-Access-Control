# Project: ABAC Access Control System

The Attribute-Based Access Control (ABAC) system is a production-ready, feature-rich platform designed for granular, time-sensitive, and context-aware authorization.

## 🚀 Key Features
- **ABAC Engine**: Priority-based evaluation with complex conditions (Department, Location, Time, etc.).
- **JIT Access Requests**: Just-In-Time requesting and approval workflow for temporary permissions.
- **Real-time Monitoring**: Dashboard with Security Health Score, Threat Heatmap, and Audit Logs.
- **Traceability**: Evaluation Logic Tree ("Why Denied?") for debugging authorization failures.
- **Performance**: Redis-backed policy and resource caching.
- **Premium UI**: 3D animations, dark theme, and interactive data visualizations.

## 📋 Table of Contents
1. [Architecture](#architecture)
2. [Setup & Installation](#setup--installation)
3. [JIT Workflow](#jit-workflow)
4. [Tech Stack](#tech-stack)

## 🏗 Architecture
The system follows a modern decoupled architecture with a centralized ABAC engine.

```mermaid
graph TD
    User((User))
    Admin((Admin))
    Front[React Frontend]
    Back[Express Backend]
    Engine[ABAC Engine]
    Redis[(Redis Cache)]
    Mongo[(MongoDB)]

    User -->|Access Check| Front
    Admin -->|Manage Policies| Front
    Front -->|API Calls| Back
    Back -->|Context| Engine
    Engine -->|Policies| Mongo
    Engine <-->|Cache| Redis
    Back -->|Decision| User
```

## 🛠 Setup & Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or URI)
- Redis Server (running on localhost:6379)

### Backend
1. `cd backend`
2. `npm install`
3. `npm run seed` (Initial policy & user setup)
4. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. `PORT=3001 npm start`

## 🔄 JIT Workflow
1. User attempts to access a resource (e.g., `uon://reports/medical`) and is denied due to time or role constraints.
2. User submits a **JIT Request** with a reason and duration.
3. Admin receives a **Real-time Notification** badge in the sidebar.
4. Admin reviews and **Approves** the request in the Requests Dashboard.
5. A high-priority temporary policy is created, granting access till expiration.

## 💻 Tech Stack
- **Frontend**: React, Recharts, Framer Motion, Axios.
- **Backend**: Node.js, Express, Mongoose, Redis.
- **UON Patterns**: Unified Object Notation for resource matching.

---
Developed as a part of the ABAC System Polish and Verification task.
