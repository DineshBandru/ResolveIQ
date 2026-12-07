# ResolveIQ — Intelligent IT Incident Management System

> A 60-minute collaborative full-stack development challenge.

| Parameter | Description |
|---|---|
| Project | ResolveIQ |
| Domain | Enterprise IT Service Management |
| Development Duration | 60 Minutes |
| Team Size | 3 Developers |
| Difficulty | Intermediate |
| Architecture | Modular Monolithic Architecture |
| Technology Stack | MERN |
| Project Status | Planned / Under Development |

---

## 1. Problem Statement

Organizations face challenges in managing employee IT support requests, incident classification, engineer allocation and timely issue resolution.

Manual incident management can lead to delayed responses, inappropriate ticket prioritization, inefficient resource utilization and limited operational visibility.

ResolveIQ aims to develop a centralized platform that automatically classifies technical incidents, calculates their priority, assigns suitable support engineers, tracks resolution deadlines and provides an administrative dashboard.

---

## 2. Project Objectives

- Develop a functional full-stack application within 60 minutes.
- Implement REST API communication.
- Automate incident classification and prioritization.
- Assign incidents based on engineer expertise and workload.
- Track ticket status and resolution deadlines.
- Display incident statistics through a dashboard.
- Demonstrate effective GitHub collaboration.

---

## 3. Project Scope

### Mandatory Features

- Create support tickets.
- Retrieve and display tickets.
- Automatic incident classification.
- Automatic priority calculation.
- Automatic engineer assignment.
- SLA deadline calculation.
- Ticket status updates.
- Dashboard statistics.

### Optional Features

Implement only if sufficient time remains:

- Ticket search and filtering.
- Category-based charts.
- Responsive UI.
- Overdue ticket highlighting.

### Out of Scope

- Login and registration.
- JWT authentication.
- Role-based authorization.
- Email notifications.
- External AI APIs.
- Microservices.
- Real-time WebSocket communication.
- Production-grade deployment.

---

## 4. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js + Vite |
| Styling | CSS |
| Navigation | React Router |
| API Communication | Axios |
| Backend | Node.js + Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Fallback Storage | JavaScript Array |
| Automation | JavaScript |
| API Testing | Postman / curl |
| Version Control | Git and GitHub |

---

## 5. System Architecture

    +------------------------------------+
    |         APPLICATION USERS          |
    |    Employee / Engineer / Admin     |
    +------------------+-----------------+
                       |
                       v
    +------------------------------------+
    |          REACT FRONTEND            |
    |                                    |
    |  Dashboard                         |
    |  Create Ticket                     |
    |  Manage Tickets                    |
    +------------------+-----------------+
                       |
                  REST API
                       |
                       v
    +------------------------------------+
    |          EXPRESS BACKEND           |
    |                                    |
    |  Request Validation                |
    |  Ticket Management                 |
    |  Dashboard Statistics              |
    +-----------+------------------------+
                |
                v
    +------------------------------------+
    |          AUTOMATION ENGINE         |
    |                                    |
    |  Incident Classification           |
    |  Priority Calculation              |
    |  Engineer Assignment                |
    |  SLA Calculation                    |
    +------------------+-----------------+
                       |
                       v
    +------------------------------------+
    |        MONGODB DATABASE            |
    |                                    |
    |          Tickets Collection        |
    +------------------------------------+

The backend communicates with MongoDB using Mongoose.

If MongoDB is unavailable, the team can temporarily use an in-memory JavaScript array.

---

## 6. Application Workflow

    Employee Reports Incident
               |
               v
    Validate Input Fields
               |
               v
    Automatically Classify Incident
               |
               v
    Calculate Incident Priority
               |
               v
    Assign Suitable Engineer
               |
               v
    Calculate SLA Deadline
               |
               v
    Store Ticket in Database
               |
               v
    Display Ticket in Management Page
               |
               v
    Engineer Updates Ticket Status
               |
               v
    Dashboard Statistics Updated

---

## 7. Team Responsibilities

### Developer 1 — Frontend Development

Branch: `feature/frontend`

Responsibilities:

- Initialize frontend components.
- Create navigation bar.
- Develop ticket creation form.
- Display tickets in a table.
- Implement status update functionality.
- Develop dashboard statistic cards.
- Integrate backend APIs.
- Handle loading and error messages.

File ownership:

    client/

### Developer 2 — Backend Development

Branch: `feature/backend`

Responsibilities:

- Configure Express server.
- Configure MongoDB connection.
- Create ticket schema.
- Implement REST API endpoints.
- Validate incoming requests.
- Implement ticket status updates.
- Calculate dashboard statistics.
- Integrate automation functions.
- Test backend endpoints.

File ownership:

    server/index.js
    server/routes/
    server/models/
    server/package.json

### Developer 3 — Automation and Integration

Branch: `feature/automation`

Responsibilities:

- Implement incident classification.
- Implement priority calculation.
- Implement engineer assignment.
- Implement SLA calculation.
- Coordinate API contracts.
- Review pull requests.
- Merge feature branches.
- Conduct end-to-end testing.
- Prepare final demonstration.

File ownership:

    server/services/
    README.md

---

## 8. Repository Structure

    ResolveIQ/
    |
    |-- client/
    |   |-- src/
    |   |   |-- components/
    |   |   |   |-- Navbar.jsx
    |   |   |-- pages/
    |   |   |   |-- Dashboard.jsx
    |   |   |   |-- CreateTicket.jsx
    |   |   |   |-- Tickets.jsx
    |   |   |-- api.js
    |   |   |-- App.jsx
    |   |   |-- main.jsx
    |   |   |-- index.css
    |   |-- package.json
    |
    |-- server/
    |   |-- models/
    |   |   |-- Ticket.js
    |   |-- routes/
    |   |   |-- tickets.js
    |   |-- services/
    |   |   |-- automation.js
    |   |-- index.js
    |   |-- .env.example
    |   |-- package.json
    |
    |-- .gitignore
    |-- README.md

Avoid unnecessary architectural layers due to the limited development time.

---

## 9. Database Schema

Collection: `tickets`

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique identifier |
| title | String | Incident title |
| description | String | Incident description |
| employeeName | String | Employee reporting issue |
| urgency | String | LOW, MEDIUM or HIGH |
| category | String | Automatically calculated |
| priority | String | Automatically calculated |
| assignedTo | String | Assigned engineer |
| status | String | Current ticket status |
| dueAt | Date | SLA deadline |
| createdAt | Date | Creation timestamp |
| updatedAt | Date | Last modification |

Default status: `OPEN`

Supported statuses:

    OPEN → IN_PROGRESS → RESOLVED

The backend must validate status transitions.

---

## 10. Automation Engine

File: `server/services/automation.js`

The automation developer must export four functions using ES modules:

    classifyTicket(title, description)

    calculatePriority(category, urgency)

    assignEngineer(category, tickets)

    calculateSLA(priority, createdAt)

These function names and parameters must not be changed without informing the backend developer.

### 10.1 Incident Classification

Combine the incident title and description, convert them to lowercase and identify matching keywords.

| Keywords | Category |
|---|---|
| vpn, wifi, wi-fi, internet, network | NETWORK |
| laptop, keyboard, battery, monitor | HARDWARE |
| application, crash, installation | SOFTWARE |
| password, login, locked | ACCESS |
| phishing, malware, suspicious | SECURITY |
| No matching keywords | OTHER |

If multiple categories match, use the category with the most matching keywords.

Use a fixed category order to resolve ties.

### 10.2 Priority Calculation

| Condition | Priority |
|---|---|
| SECURITY category with HIGH urgency | CRITICAL |
| HIGH urgency | HIGH |
| MEDIUM urgency | MEDIUM |
| LOW urgency | LOW |

This is a deterministic rule-based algorithm and does not require an AI API.

### 10.3 Engineer Assignment

Use predefined fictional engineers.

    const engineers = [
      {
        name: "Engineer A",
        skills: ["NETWORK", "SECURITY"]
      },
      {
        name: "Engineer B",
        skills: ["SOFTWARE", "ACCESS", "NETWORK"]
      },
      {
        name: "Engineer C",
        skills: ["HARDWARE", "OTHER", "SOFTWARE"]
      }
    ];

Assignment procedure:

1. Identify the incident category.
2. Filter engineers with matching skills.
3. Count unresolved tickets assigned to each eligible engineer.
4. Select the engineer with the lowest workload.
5. Break ties using engineer name.
6. Return `Unassigned` if no eligible engineer exists.

Active tickets include OPEN and IN_PROGRESS tickets.

### 10.4 SLA Calculation

| Priority | Resolution Deadline |
|---|---|
| CRITICAL | 4 Hours |
| HIGH | 8 Hours |
| MEDIUM | 24 Hours |
| LOW | 72 Hours |

Formula:

    dueAt = createdAt + SLA Duration