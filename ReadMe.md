# ResolveIQ — Intelligent IT Incident Management System

## Project Overview

ResolveIQ is a frontend-only IT incident management application developed as a 60-minute collaborative practice challenge by three developers.

The application demonstrates HTML5, CSS3, JavaScript, Bootstrap, DOM manipulation and browser-based data persistence.

## Problem Statement

Organizations require an efficient platform to report, classify, assign and track employee IT incidents.

ResolveIQ simplifies incident management through rule-based classification, priority calculation, engineer assignment, SLA tracking and dashboard analytics.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Browser localStorage
- Git and GitHub

## Architecture

    Dashboard Page
    Ticket Creation Page
    Ticket Management Page
             |
             v
    JavaScript Business Logic
             |
             v
       Shared storage.js
             |
             v
        Browser localStorage

No backend, REST API or external database is required.

## Web Pages

| Page | File | Functionality |
|---|---|---|
| Dashboard | index.html | Incident statistics and recent tickets |
| Create Ticket | create.html | Ticket submission and automatic classification |
| Manage Tickets | tickets.html | View, search, filter and update tickets |

## Team Responsibilities

### Developer 1 — Dashboard

Branch: feature/dashboard

- Common navigation bar and styling.
- Dashboard statistic cards.
- Recent incidents.
- Statistics calculated from localStorage.

### Developer 2 — Ticket Creation

Branch: feature/ticket-creation

- Ticket submission form.
- Form validation.
- Incident classification.
- Priority calculation.
- Engineer assignment.
- SLA deadline generation.
- Ticket storage.

### Developer 3 — Ticket Management

Branch: feature/ticket-management

- Dynamic ticket table.
- Search and filters.
- Ticket status updates.
- Ticket details modal.
- GitHub integration and testing.

## Repository Structure

    ResolveIQ/
    |-- index.html
    |-- create.html
    |-- tickets.html
    |-- css/
    |   |-- common.css
    |   |-- dashboard.css
    |   |-- create.css
    |   |-- tickets.css
    |-- js/
    |   |-- storage.js
    |   |-- dashboard.js
    |   |-- create.js
    |   |-- automation.js
    |   |-- tickets.js
    |-- assets/
    |-- README.md

## Shared Data Contract

Storage key: resolveiq_tickets

Each ticket contains:

- id
- employeeName
- title
- description
- urgency
- category
- priority
- assignedTo
- status
- createdAt
- dueAt

Shared JavaScript functions:

- getTickets()
- saveTickets(tickets)
- addTicket(ticket)
- updateTicketStatus(id, status)

## Incident Lifecycle

OPEN → IN_PROGRESS → RESOLVED

## Implementation Plan

### Step 1 — Repository Initialization (0–5 Minutes)

- Create shared repository.
- Invite collaborators.
- Create common folder structure.
- Finalize ticket data contract.
- Implement shared storage functions.
- Create individual feature branches.

### Step 2 — Initial Development (5–15 Minutes)

- Developer 1 creates navbar and dashboard layout.
- Developer 2 creates ticket submission form.
- Developer 3 creates ticket management table.

### Step 3 — JavaScript Logic (15–25 Minutes)

- Developer 1 implements dashboard calculations.
- Developer 2 implements classification and priority logic.
- Developer 3 retrieves and renders stored tickets.

### Step 4 — Complete Features (25–35 Minutes)

- Developer 1 displays recent and overdue incidents.
- Developer 2 implements engineer assignment and SLA calculation.
- Developer 3 implements status updates, search and filters.

### Step 5 — Individual Testing (35–40 Minutes)

- Test individual modules.
- Fix obvious errors.
- Verify localStorage operations.
- Commit completed changes.

### Step 6 — GitHub Contributions (40–45 Minutes)

Each developer pushes their feature branch and creates a pull request targeting main.

### Step 7 — Integration (45–50 Minutes)

Merge branches in the following order:

1. feature/dashboard
2. feature/ticket