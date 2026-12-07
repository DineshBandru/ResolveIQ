# ResolveIQ — Intelligent IT Incident Management System

> A standardized frontend-only enterprise application designed for a 60-minute collaborative development challenge.

---

## 1. Project Overview

| Parameter | Specification |
|---|---|
| Project Name | ResolveIQ |
| Domain | Enterprise IT Service Management |
| Development Duration | 60 Minutes |
| Team Size | 3 Developers |
| Difficulty | Intermediate |
| Frontend | HTML5, CSS3, JavaScript |
| UI Framework | Bootstrap 5 |
| Architecture | Multi-page frontend application |
| Storage | Browser localStorage |
| Version Control | Git and GitHub |
| Theme | Enterprise Light Theme |
| Project Status | Planned / Under Development |

---

## 2. Problem Statement

Large organizations face challenges in managing employee IT support requests, incident classification, resource allocation and timely issue resolution.

Manual incident management may lead to delayed responses, inappropriate ticket prioritization, inefficient engineer allocation and limited operational visibility.

ResolveIQ aims to provide a centralized incident management interface that enables employees to report technical issues, automatically classifies and prioritizes incidents, assigns suitable support engineers, calculates resolution deadlines and displays incident statistics.

The application simulates an enterprise IT support system using frontend technologies and browser-based data persistence.

---

## 3. Project Objectives

- Develop a working frontend application within 60 minutes.
- Maintain a consistent design system across all webpages.
- Implement reusable navigation and shared components.
- Demonstrate JavaScript DOM manipulation and business logic.
- Implement browser-based persistent storage.
- Automatically classify and prioritize incidents.
- Assign engineers based on specialization and workload.
- Maintain a complete incident lifecycle.
- Prevent stale application data during page navigation.
- Demonstrate collaborative development using GitHub.

---

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic webpage structure |
| CSS3 | Shared design system and page-specific styling |
| Bootstrap 5.3.3 | Responsive UI components and utilities |
| Vanilla JavaScript | Application logic and event handling |
| localStorage | Persistent ticket storage |
| JSON | Serialization and deserialization |
| Git | Version control |
| GitHub | Collaboration and pull requests |
| Live Server / Python Server | Local execution |

Bootstrap 5.3.3 is the selected project version to ensure consistent behavior. It is not a claim that this is the latest Bootstrap release.

No frameworks, npm packages, backend services or external databases are required.

---

## 5. Application Architecture

    +---------------------------------------------+
    |                 BROWSER                     |
    +---------------------------------------------+
    |                                             |
    |   index.html   create.html   tickets.html   |
    |   Dashboard    Create        Management     |
    |                                             |
    +----------------------+----------------------+
                           |
                           v
    +---------------------------------------------+
    |          SHARED PRESENTATION LAYER          |
    |                                             |
    |   Bootstrap CSS                             |
    |   common.css                                |
    |   components.js                             |
    |   Shared Navbar                             |
    |   Shared Footer                             |
    |   Design Tokens                             |
    +----------------------+----------------------+
                           |
                           v
    +---------------------------------------------+
    |           APPLICATION LOGIC LAYER           |
    |                                             |
    |   dashboard.js                              |
    |   create.js                                 |
    |   automation.js                             |
    |   tickets.js                                |
    +----------------------+----------------------+
                           |
                           v
    +---------------------------------------------+
    |            SHARED SERVICE LAYER             |
    |                                             |
    |   config.js                                 |
    |   storage.js                                |
    |   utils.js                                  |
    +----------------------+----------------------+
                           |
                           v
    +---------------------------------------------+
    |             BROWSER LOCALSTORAGE            |
    |          Key: resolveiq_tickets              |
    +---------------------------------------------+

All pages must use the same design system, configuration, storage functions and ticket data contract.

No HTTP API endpoints are necessary.

Shared JavaScript functions serve as the internal application interface.

---

## 6. Application Scope

### Mandatory Features

- Shared responsive navigation.
- Consistent typography and colors.
- Dashboard statistic cards.
- Ticket creation form.
- Form validation.
- Automatic incident classification.
- Priority calculation.
- Engineer assignment.
- SLA deadline generation.
- Ticket listing.
- Ticket status updates.
- Persistent browser storage.
- Cross-page data consistency.

### Optional Features

Implement only after mandatory functionality works:

- Ticket search.
- Status filtering.
- Priority filtering.
- Category filtering.
- Bootstrap details modal.
- Recent incidents.
- Notification toast messages.
- Overdue highlighting.

### Out of Scope

- React or Angular.
- Backend REST APIs.
- Database servers.
- Authentication.
- Authorization.
- AI model integration.
- Real-time network communication.
- Service workers.
- Progressive Web App caching.
- Multi-device synchronization.
- Production-grade security.

---

## 7. Global Design System

Every developer must use the following visual standards.

Page-specific CSS must not redefine global design tokens.

The shared design system is maintained in:

    css/common.css

### 7.1 Color Palette

| Token | Color Name | HEX | Usage |
|---|---|---|---|
| Primary | Enterprise Blue | #2563EB | Primary buttons, links, active navigation |
| Primary Hover | Dark Blue | #1D4ED8 | Hover states |
| Secondary | Slate | #64748B | Secondary text and actions |
| Navbar | Dark Navy | #0F172A | Navigation bar and footer |
| Background | Light Slate | #F1F5F9 | Application background |
| Surface | White | #FFFFFF | Cards, forms and tables |
| Main Text | Dark Slate | #0F172A | Headings and important text |
| Muted Text | Slate Gray | #64748B | Descriptions and metadata |
| Border | Light Gray | #E2E8F0 | Borders and separators |
| Success | Green | #16A34A | Resolved tickets and success indicators |
| Warning | Amber | #D97706 | High priority and warnings |
| Danger | Red | #DC2626 | Critical incidents and errors |
| Progress | Purple | #7C3AED | In-progress tickets |
| Information | Cyan Blue | #0369A1 | Medium-priority information |

### 7.2 Color Usage Rules

- Use the primary color for important interactive elements.
- Use white backgrounds for cards, tables and forms.
- Use the light slate application background throughout the application.
- Use dark navy for the navbar and footer.
- Do not introduce unrelated colors into individual pages.
- Do not use gradients during the initial implementation.
- Use color and text together when identifying priority or status.
- Use accessible text colors with sufficient contrast against backgrounds.

### 7.3 Typography

Use a system font stack instead of external web fonts.

    font-family:
        system-ui,
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        sans-serif;

This avoids external font dependencies and unnecessary network requests.

| Element | Desktop Size | Mobile Size | Weight |
|---|---|---|---|
| Brand Name | 22px | 20px | 700 |
| Page Heading (h1) | 28px | 24px | 700 |
| Section Heading (h2) | 22px | 20px | 600 |
| Card Heading (h3) | 18px | 18px | 600 |
| Dashboard Value | 32px | 28px | 700 |
| Body Text | 16px | 16px | 400 |
| Navigation Text | 14px | 14px | 500 |
| Button Text | 14px | 14px | 500 |
| Form Labels | 14px | 14px | 600 |
| Table Text | 14px | 14px | 400 |
| Badge Text | 12px | 12px | 600 |
| Helper Text | 13px | 13px | 400 |
| Footer Text | 13px | 13px | 400 |

Global line height:

    1.5

Heading line height:

    1.25

Avoid using a different font family or typography scale on individual pages.

### 7.4 Spacing System

Use a consistent spacing scale based on multiples of 4px.

| Token | Size | Usage |
|---|---|---|
| Space XS | 4px | Small internal spacing |
| Space SM | 8px | Icon and label spacing |
| Space MD | 12px | Related elements |
| Space Base | 16px | Form and card spacing |
| Space LG | 24px | Section and card padding |
| Space XL | 32px | Major section spacing |
| Space XXL | 48px | Large layout separation |

Prefer Bootstrap utilities when possible:

    p-3
    p-4
    m-0
    mb-3
    mb-4
    mt-4
    gap-2
    gap-3
    g-3
    g-4

Do not use arbitrary spacing such as 17px, 29px or 43px unless necessary.

### 7.5 Dimensions and Layout

| Component | Standard Dimension |
|---|---|
| Maximum content width | 1320px |
| Navbar minimum height | 64px |
| Footer minimum height | 64px |
| Desktop page padding | 24px |
| Mobile page padding | 16px |
| Card padding | 20px or 24px |
| Card border radius | 12px |
| Form control radius | 8px |
| Button border radius | 8px |
| Button minimum height | 44px |
| Input minimum height | 44px |
| Form textarea minimum height | 120px |
| Dashboard card minimum height | 120px |
| Table cell padding | 12px |
| Badge border radius | 6px |
| Standard border width | 1px |
| Maximum ticket form width | 760px |

Navbar and footer heights are minimum heights, allowing content to wrap on smaller displays.

### 7.6 Borders and Shadows

Standard card border:

    1px solid #E2E8F0

Standard card shadow:

    0 2px 8px rgba(15, 23, 42, 0.06)

Hover shadow:

    0 4px 12px rgba(15, 23, 42, 0.10)

Avoid excessive shadows, animations and decorative styling.

### 7.7 Global CSS Design Tokens

The following variables must be declared in common.css.

    :root {
        --app-primary: #2563EB;
        --app-primary-hover: #1D4ED8;
        --app-secondary: #64748B;

        --app-navbar: #0F172A;
        --app-background: #F1F5F9;
        --app-surface: #FFFFFF;

        --app-text: #0F172A;
        --app-muted: #64748B;
        --app-border: #E2E8F0;

        --app-success: #16A34A;
        --app-warning: #D97706;
        --app-danger: #DC2626;
        --app-progress: #7C3AED;
        --app-info: #0369A1;

        --app-font:
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;

        --space-xs: 4px;
        --space-sm: 8px;
        --space-md: 12px;
        --space-base: 16px;
        --space-lg: 24px;
        --space-xl: 32px;
        --space-xxl: 48px;

        --radius-sm: 6px;
        --radius-md: 8px;
        --radius-lg: 12px;

        --navbar-height: 64px;
        --footer-height: 64px;
        --control-height: 44px;

        --content-width: 1320px;

        --shadow-card:
            0 2px 8px rgba(15, 23, 42, 0.06);

        --shadow-hover:
            0 4px 12px rgba(15, 23, 42, 0.10);
    }

### 7.8 Global CSS Base Rules

    body {
        margin: 0;
        background: var(--app-background);
        color: var(--app-text);
        font-family: var(--app-font);
        font-size: 16px;
        line-height: 1.5;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
    }

    main {
        flex: 1;
        min-width: 0;
    }

    .app-container {
        max-width: var(--content-width);
        width: 100%;
        margin-inline: auto;
        padding: 24px;
    }

    .app-navbar {
        min-height: var(--navbar-height);
        background: var(--app-navbar);
    }

    .app-footer {
        min-height: var(--footer-height);
        background: var(--app-navbar);
        color: #FFFFFF;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        text-align: center;
        font-size: 13px;
    }

    .app-card {
        background: var(--app-surface);
        border: 1px solid var(--app-border);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-card);
        padding: 24px;
    }

    .page-title {
        font-size: 28px;
        font-weight: 700;
        line-height: 1.25;
        margin-bottom: 8px;
    }

    .page-subtitle {
        font-size: 14px;
        color: var(--app-muted);
        margin-bottom: 24px;
    }

    .btn,
    .form-control,
    .form-select {
        border-radius: var(--radius-md);
        min-height: var(--control-height);
        font-size: 14px;
    }

    .form-label {
        font-size: 14px;
        font-weight: 600;
    }

    .form-control,
    .form-select {
        border-color: var(--app-border);
    }

    .btn-primary {
        --bs-btn-bg: var(--app-primary);
        --bs-btn-border-color: var(--app-primary);
        --bs-btn-hover-bg: var(--app-primary-hover);
        --bs-btn-hover-border-color:
            var(--app-primary-hover);
        --bs-btn-active-bg: var(--app-primary-hover);
        --bs-btn-active-border-color:
            var(--app-primary-hover);
    }

    .table {
        font-size: 14px;
    }

    .table th,
    .table td {
        padding: 12px;
        vertical-align: middle;
    }

    .app-badge {
        display: inline-block;
        font-size: 12px;
        font-weight: 600;
        padding: 6px 10px;
        border-radius: var(--radius-sm);
        white-space: nowrap;
    }

    @media (max-width: 767px) {
        .app-container {
            padding: 16px;
        }

        .page-title {
            font-size: 24px;
        }

        .app-card {
            padding: 16px;
        }
    }

### 7.9 CSS Ownership Rules

Developer 1 owns:

    css/common.css

Developer 2 owns:

    css/create.css

Developer 3 owns:

    css/tickets.css

Developer 1 also owns:

    css/dashboard.css

Page-specific styles should use scoped selectors.

Examples:

    .dashboard-page .stat-card

    .create-page .ticket-form

    .tickets-page .ticket-table

Do not redefine the following in page-specific styles:

    body
    :root
    .navbar
    .btn
    .form-control
    .card
    .container

Changes to global styling must be communicated to the other developers.

---

## 8. Responsive Design Standards

Use Bootstrap's standard responsive breakpoints.

| Breakpoint | Width |
|---|---|
| xs | Below 576px |
| sm | 576px and above |
| md | 768px and above |
| lg | 992px and above |
| xl | 1200px and above |
| xxl | 1400px and above |

### Dashboard

Use:

    row g-3

    col-12 col-sm-6 col-lg-4

Expected behavior:

- Mobile: One card per row.
- Small devices: Two cards per row.
- Desktop: Three cards per row.

### Create Ticket

- Maximum form width: 760px.
- Center the form horizontally.
- Use full-width inputs.
- Stack form elements vertically on mobile.
- Use Bootstrap row and column utilities where appropriate.

### Manage Tickets

Wrap the table inside:

    <div class="table-responsive">
        ...
    </div>

Do not allow the entire page to overflow horizontally.

The navigation bar must collapse on smaller screens.

---

## 9. Shared Bootstrap Configuration

All three HTML pages must use exactly the same Bootstrap version.

Selected version:

    Bootstrap 5.3.3

CSS:

    https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css

JavaScript bundle:

    https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js

The JavaScript bundle contains the dependencies required for components such as dropdowns and the responsive navbar.

If internet access is unavailable, use locally downloaded files:

    assets/vendor/bootstrap.min.css

    assets/vendor/bootstrap.bundle.min.js

Do not mix local and CDN Bootstrap files unnecessarily.

Do not include multiple Bootstrap versions in one page.

Bootstrap CSS must load before common.css.

Page-specific CSS must load after common.css.

Bootstrap JavaScript must load before scripts that initialize Bootstrap components.

---

## 10. Shared HTML Page Template

All developers must follow the same HTML skeleton.

    <!DOCTYPE html>
    <html lang="en">

    <head>
        <meta charset="UTF-8">

        <meta
            name="viewport"
            content="width=device-width, initial-scale=1">

        <title>ResolveIQ | Page Name</title>

        <link
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
            rel="stylesheet">

        <link
            href="css/common.css?v=1"
            rel="stylesheet">

        <link
            href="css/PAGE.css?v=1"
            rel="stylesheet">
    </head>

    <body class="PAGE-page" data-page="PAGE">

        <div id="app-navbar"></div>

        <main class="app-container">

            <header class="mb-4">
                <h1 class="page-title">
                    Page Heading
                </h1>

                <p class="page-subtitle">
                    Page Description
                </p>
            </header>

            <!-- Page-specific content -->

        </main>

        <div id="app-footer"></div>

        <script
            src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js">
        </script>

        <script src="js/config.js?v=1"></script>
        <script src="js/storage.js?v=1"></script>
        <script src="js/utils.js?v=1"></script>
        <script src="js/components.js?v=1"></script>

        <script src="js/PAGE.js?v=1"></script>

    </body>
    </html>

Replace PAGE with the corresponding page identifier.

| HTML Page | Body Class | Page Identifier | Page Script |
|---|---|---|---|
| index.html | dashboard-page | dashboard | dashboard.js |
| create.html | create-page | create | create.js |
| tickets.html | tickets-page | tickets | tickets.js |

The Create Ticket page must additionally load automation.js before create.js.

    <script src="js/automation.js?v=1"></script>
    <script src="js/create.js?v=1"></script>

All scripts use classic JavaScript script loading for simplicity.

Do not mix ES module syntax with classic scripts without coordinating the change.

---

## 11. Shared Reusable Components

All common UI components must be maintained in:

    js/components.js

Owner: Developer 1.

### 11.1 Shared Navbar

The navbar must contain:

- ResolveIQ brand.
- Dashboard link.
- Create Ticket link.
- Manage Tickets link.
- Responsive mobile navigation toggle.
- Active page indication.

Navigation contract:

| Label | Destination |
|---|---|
| ResolveIQ | index.html |
| Dashboard | index.html |
| Create Ticket | create.html |
| Manage Tickets | tickets.html |

All URLs must use relative paths so the application can run locally or within a hosted project subdirectory.

Do not use hardcoded localhost URLs for page navigation.

The navbar should be generated through a single shared JavaScript function.

    function renderNavbar(activePage)

Expected implementation structure:

    function renderNavbar(activePage) {

        const pages = [
            {
                id: "dashboard",
                name: "Dashboard",
                href: "index.html"
            },
            {
                id: "create",
                name: "Create Ticket",
                href: "create.html"
            },
            {
                id: "tickets",
                name: "Manage Tickets",
                href: "tickets.html"
            }
        ];

        const links = pages.map(page => `
            <li class="nav-item">
                <a
                    class="nav-link ${
                        page.id === activePage
                            ? "active fw-semibold"
                            : ""
                    }"
                    ${
                        page.id === activePage
                            ? 'aria-current="page"'
                            : ""
                    }
                    href="${page.href}">
                    ${page.name}
                </a>
            </li>
        `).join("");

        document.getElementById("app-navbar")
            .innerHTML = `
            <nav
                class="navbar navbar-expand-md
                navbar-dark app-navbar"
                data-bs-theme="dark">

                <div class="container-fluid px-3 px-md-4">

                    <a
                        class="navbar-brand fw-bold"
                        href="index.html">
                        ResolveIQ
                    </a>

                    <button
                        class="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNavigation"
                        aria-controls="mainNavigation"
                        aria-expanded="false"
                        aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon">
                        </span>
                    </button>

                    <div
                        class="collapse navbar-collapse"
                        id="mainNavigation">

                        <ul class="navbar-nav ms-auto">
                            ${links}
                        </ul>

                    </div>
                </div>
            </nav>
        `;
    }

This example only inserts predefined application navigation values, not user-provided HTML.

### 11.2 Shared Footer

All pages must display the same footer.

    ResolveIQ | Enterprise IT Incident Management

    Educational Practice Project

Function:

    function renderFooter()

Suggested implementation:

    function renderFooter() {
        const footer =
            document.getElementById("app-footer");

        footer.innerHTML = `
            <footer class="app-footer">
                <div>
                    ResolveIQ |
                    Enterprise IT Incident Management
                    <br>
                    Educational Practice Project
                </div>
            </footer>
        `;
    }

### 11.3 Initialize Shared Components

At the end of components.js:

    renderNavbar(document.body.dataset.page);

    renderFooter();

This ensures the correct active navigation item is displayed automatically on each page.

Developers must not independently create separate navbar or footer designs.

### 11.4 Shared Component Function Contract

| Function | File | Purpose |
|---|---|---|
| renderNavbar(activePage) | components.js | Render common navigation |
| renderFooter() | components.js | Render common footer |
| formatDate(dateString) | utils.js | Display consistent dates |
| isOverdue(ticket) | utils.js | Detect overdue tickets |
| getPriorityClass(priority) | utils.js | Return priority badge class |
| getStatusClass(status) | utils.js | Return status badge class |
| getTickets() | storage.js | Retrieve stored tickets |
| addTicket(ticket) | storage.js | Persist a new ticket |
| updateTicketStatus(id, status) | storage.js | Persist status changes |

The shared components must be loaded on all three pages.

---

## 12. Shared UI Component Standards

### 12.1 Buttons

Primary button:

    btn btn-primary

Usage:

- Create ticket.
- Submit ticket.
- Important confirmation actions.

Secondary button:

    btn btn-outline-secondary

Usage:

- Cancel.
- Back.
- Reset filters.

Success button:

    btn btn-success

Usage:

- Resolve incident.

Danger button:

    btn btn-danger

Usage:

- Destructive actions, if implemented.

All buttons must use consistent border radii and minimum heights.

Do not create unrelated button designs.

### 12.2 Priority Badges

| Priority | Background | Text Color | CSS Class |
|---|---|---|---|
| LOW | #F1F5F9 | #475569 | priority-low |
| MEDIUM | #DBEAFE | #1E40AF | priority-medium |
| HIGH | #FEF3C7 | #92400E | priority-high |
| CRITICAL | #FEE2E2 | #B91C1C | priority-critical |

Shared CSS:

    .priority-low {
        background: #F1F5F9;
        color: #475569;
    }

    .priority-medium {
        background: #DBEAFE;
        color: #1E40AF;
    }

    .priority-high {
        background: #FEF3C7;
        color: #92400E;
    }

    .priority-critical {
        background: #FEE2E2;
        color: #B91C1C;
    }

### 12.3 Status Badges

| Status | Background | Text Color | CSS Class |
|---|---|---|---|
| OPEN | #DBEAFE | #1D4ED8 | status-open |
| IN_PROGRESS | #EDE9FE | #6D28D9 | status-in-progress |
| RESOLVED | #DCFCE7 | #166534 | status-resolved |
| OVERDUE | #FEE2E2 | #B91C1C | status-overdue |

OVERDUE is a calculated indicator, not a stored ticket status.

Shared CSS:

    .status-open {
        background: #DBEAFE;
        color: #1D4ED8;
    }

    .status-in-progress {
        background: #EDE9FE;
        color: #6D28D9;
    }

    .status-resolved {
        background: #DCFCE7;
        color: #166534;
    }

    .status-overdue {
        background: #FEE2E2;
        color: #B91C1C;
    }

### 12.4 Form Standards

All forms must:

- Use Bootstrap form-label.
- Use Bootstrap form-control or form-select.
- Associate labels with input IDs.
- Use required attributes where applicable.
- Trim whitespace from textual input.
- Display readable validation messages.
- Prevent invalid form submissions.
- Maintain consistent control heights.

### 12.5 Notification Standards

Use Bootstrap alerts.

| Situation | Component |
|---|---|
| Ticket created | alert alert-success |
| Ticket updated | alert alert-success |
| Invalid input | alert alert-danger |
| No tickets available | alert alert-info |
| Storage unavailable | alert alert-danger |
| Invalid status transition | alert alert-warning |

Bootstrap toast notifications are optional.

Do not display success messages before storage operations actually succeed.

### 12.6 Empty State Standards

Dashboard:

    No incidents have been reported yet.

Manage Tickets:

    No tickets found. Create your first ticket.

Filtered results:

    No tickets match the selected filters.

Empty dashboards must display zero rather than undefined, NaN or hardcoded sample values.

---

## 13. Project Folder Structure

    ResolveIQ/
    |
    |-- index.html
    |-- create.html
    |-- tickets.html
    |
    |-- css/
    |   |-- common.css
    |   |-- dashboard.css
    |   |-- create.css
    |   |-- tickets.css
    |
    |-- js/
    |   |-- config.js
    |   |-- storage.js
    |   |-- utils.js
    |   |-- components.js
    |   |-- dashboard.js
    |   |-- create.js
    |   |-- automation.js
    |   |-- tickets.js
    |
    |-- assets/
    |   |-- images/
    |   |-- vendor/
    |
    |-- .gitignore
    |-- README.md

### File Responsibilities

| File | Purpose | Owner |
|---|---|---|
| index.html | Dashboard page | Developer 1 |
| dashboard.css | Dashboard styling | Developer 1 |
| dashboard.js | Dashboard logic | Developer 1 |
| common.css | Shared design system | Developer 1 |
| components.js | Navbar and footer | Developer 1 |
| create.html | Ticket creation page | Developer 2 |
| create.css | Ticket form styling | Developer 2 |
| create.js | Ticket submission logic | Developer 2 |
| automation.js | Automation algorithms | Developer 2 |
| tickets.html | Ticket management page | Developer 3 |
| tickets.css | Management styling | Developer 3 |
| tickets.js | Ticket rendering and updates | Developer 3 |
| config.js | Shared configuration | Team Lead |
| storage.js | Shared storage service | Team Lead |
| utils.js | Shared utilities | Team Lead |
| README.md | Documentation | Team Lead |

Developer 3 acts as team lead and integration owner.

---

## 14. Shared Application Configuration

File:

    js/config.js

Purpose:

Maintain a single source of truth for configuration constants.

    const APP_CONFIG = Object.freeze({

        APP_NAME: "ResolveIQ",

        APP_VERSION: "1.0.0",

        STORAGE_SCHEMA_VERSION: 1,

        STORAGE_KEY: "resolveiq_tickets",

        VERSION_KEY: "resolveiq_schema_version",

        STATUSES: Object.freeze({
            OPEN: "OPEN",
            IN_PROGRESS: "IN_PROGRESS",
            RESOLVED: "RESOLVED"
        }),

        PRIORITIES: Object.freeze({
            LOW: "LOW",
            MEDIUM: "MEDIUM",
            HIGH: "HIGH",
            CRITICAL: "CRITICAL"
        }),

        CATEGORIES: Object.freeze([
            "NETWORK",
            "HARDWARE",
            "SOFTWARE",
            "ACCESS",
            "SECURITY",
            "OTHER"
        ]),

        SLA_HOURS: Object.freeze({
            LOW: 72,
            MEDIUM: 24,
            HIGH: 8,
            CRITICAL: 4
        })
    });

Every developer must refer to APP_CONFIG rather than creating independent configuration values.

---

## 15. Shared Ticket Data Contract

All pages must use the same ticket object structure.

### Storage Key

    resolveiq_tickets

### Storage Format

A JSON-serialized array of ticket objects.

Example:

    [
        {
            "id": "TKT-001",
            "employeeName": "Employee A",
            "title": "VPN connection failure",
            "description": "Unable to access office VPN",
            "urgency": "HIGH",
            "category": "NETWORK",
            "priority": "HIGH",
            "assignedTo": "Engineer A",
            "status": "OPEN",
            "createdAt": "2026-12-07T10:00:00.000Z",
            "dueAt": "2026-12-07T18:00:00.000Z",
            "updatedAt": "2026-12-07T10:00:00.000Z"
        }
    ]

### Field Specifications

| Field | Type | Source |
|---|---|---|
| id | String | Application generated |
| employeeName | String | User input |
| title | String | User input |
| description | String | User input |
| urgency | String | User selection |
| category | String | Classification |
| priority | String | Priority calculation |
| assignedTo | String | Assignment algorithm |
| status | String | Application |
| createdAt | ISO date string | JavaScript Date |
| dueAt | ISO date string | SLA calculation |
| updatedAt | ISO date string | JavaScript Date |

### Data Consistency Rules

- Use camelCase for JavaScript object fields.
- Use uppercase enum values.
- Do not rename properties independently.
- Store dates using ISO strings.
- Format dates only when displaying them.
- Use strings for ticket IDs.
- Do not use array indexes as ticket identifiers.
- Do not store calculated dashboard totals separately.
- Derive dashboard statistics from the ticket collection.
- Do not maintain separate storage keys for each webpage.

---

## 16. Shared Storage Service

File:

    js/storage.js

Owner: Team Lead.

This file must be finalized before individual feature development begins.

### 16.1 Storage Functions

    function getTickets() {

        const raw = localStorage.getItem(
            APP_CONFIG.STORAGE_KEY
        );

        if (raw === null) {
            return [];
        }

        const tickets = JSON.parse(raw);

        if (!Array.isArray(tickets)) {
            throw new Error(
                "Invalid ticket storage format."
            );
        }

        return tickets;
    }

    function saveTickets(tickets) {

        if (!Array.isArray(tickets)) {
            throw new Error(
                "Tickets must be an array."
            );
        }

        localStorage.setItem(
            APP_CONFIG.STORAGE_KEY,
            JSON.stringify(tickets)
        );

        window.dispatchEvent(
            new Event("resolveiq:tickets-updated")
        );
    }

    function addTicket(ticket) {

        const tickets = getTickets();

        if (tickets.some(t => t.id === ticket.id)) {
            throw new Error("Duplicate ticket ID.");
        }

        tickets.push(ticket);

        saveTickets(tickets);

        return ticket;
    }

    function updateTicketStatus(id, newStatus) {

        const tickets = getTickets();

        const ticket = tickets.find(
            t => t.id === id
        );

        if (!ticket) {
            return false;
        }

        const transitions = {
            OPEN: "IN_PROGRESS",
            IN_PROGRESS: "RESOLVED"
        };

        if (transitions[ticket.status] !== newStatus) {
            return false;
        }

        ticket.status = newStatus;

        ticket.updatedAt =
            new Date().toISOString();

        saveTickets(tickets);

        return true;
    }

    function getTicketById(id) {
        return getTickets().find(
            ticket => ticket.id === id
        ) || null;
    }

### 16.2 Storage Function Contract

| Function | Input | Output |
|---|---|---|
| getTickets() | None | Ticket array |
| saveTickets(tickets) | Ticket array | None |
| addTicket(ticket) | Ticket object | Saved ticket |
| updateTicketStatus(id, status) | ID and status | Boolean |
| getTicketById(id) | Ticket ID | Ticket object or null |

All page-specific JavaScript files must use these functions.

Do not directly modify localStorage from multiple page scripts.

### 16.3 Error Handling

Storage operations may fail due to:

- Invalid JSON.
- Disabled browser storage.
- Storage quota limitations.
- Incorrect data formats.

Page-level code must handle these errors.

Example:

    try {
        addTicket(ticket);
        showSuccessMessage();
    } catch (error) {
        console.error(error);
        showErrorMessage(
            "Unable to save ticket."
        );
    }

Do not automatically replace corrupted storage with an empty array and silently lose existing records.

---

## 17. Shared Utility Functions

File:

    js/utils.js

Owner: Team Lead.

### 17.1 Date Formatting

    function formatDate(dateString) {

        const date = new Date(dateString);

        if (Number.isNaN(date.getTime())) {
            return "Invalid date";
        }

        return date.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Kolkata"
        });
    }

All pages must display dates in the same format and timezone.

Dates remain ISO strings in storage.

### 17.2 Overdue Calculation

    function isOverdue(ticket) {

        return (
            ticket.status !== "RESOLVED" &&
            new Date(ticket.dueAt).getTime()
                < Date.now()
        );
    }

Do not store overdue as a permanent boolean because it changes over time.

Calculate it whenever tickets are rendered.

### 17.3 Priority Classes

    function getPriorityClass(priority) {

        const classes = {
            LOW: "priority-low",
            MEDIUM: "priority-medium",
            HIGH: "priority-high",
            CRITICAL: "priority-critical"
        };

        return classes[priority]
            || "priority-low";
    }

### 17.4 Status Classes

    function getStatusClass(status) {

        const classes = {
            OPEN: "status-open",
            IN_PROGRESS: "status-in-progress",
            RESOLVED: "status-resolved"
        };

        return classes[status]
            || "status-open";
    }

### 17.5 Ticket ID Generation

    function generateTicketId() {

        return "TKT-" + crypto.randomUUID();
    }

The application should run on localhost or HTTPS, where crypto.randomUUID() is available in supported browsers.

A shorter display identifier may be derived for table presentation, but the full ID must be retained for ticket lookup and updates.

### 17.6 Display Labels

    function formatStatus(status) {

        const labels = {
            OPEN: "Open",
            IN_PROGRESS: "In Progress",
            RESOLVED: "Resolved"
        };

        return labels[status] || "Unknown";
    }

Store canonical status values and use formatted labels only for presentation.

---

## 18. Cross-Page Integration Contract

The application contains three interconnected webpages.

All pages use the same storage service.

### 18.1 Page-to-Page Data Flow

    create.html
         |
         | User submits ticket
         v
    automation.js
         |
         | Generate category, priority,
         | engineer and SLA
         v
    storage.js
         |
         | addTicket(ticket)
         v
    localStorage
         |
         +----------------------------+
         |                            |
         v                            v
    index.html                  tickets.html
         |                            |
    Dashboard stats             Ticket rendering
                                      |
                                      v
                           updateTicketStatus()
                                      |
                                      v
                                 localStorage

The dashboard and management pages retrieve the latest data from storage rather than receiving large ticket objects through URL parameters.

### 18.2 Navigation Contract

| Source | Action | Destination |
|---|---|---|
| Dashboard | Create Ticket button | create.html |
| Dashboard | View All Tickets | tickets.html |
| Dashboard | View selected incident | tickets.html?id=TICKET_ID |
| Create Ticket | Cancel | index.html |
| Create Ticket | Successful submission | tickets.html?created=1 |
| Manage Tickets | New Ticket | create.html |
| Manage Tickets | Dashboard link | index.html |

### 18.3 Redirect After Ticket Creation

After a ticket is successfully stored:

    window.location.href =
        "tickets.html?created=1";

The Create Ticket developer must not redirect before addTicket() succeeds.

### 18.4 Display Creation Success Message

The management page checks the query parameter.

    const params = new URLSearchParams(
        window.location.search
    );

    if (params.get("created") === "1") {

        // Display a Bootstrap success alert.

        params.delete("created");

        const query = params.toString();

        history.replaceState(
            null,
            "",
            window.location.pathname +
            (query ? "?" + query : "") +
            window.location.hash
        );
    }

Removing the parameter prevents the success alert from reappearing after every browser refresh.

### 18.5 Ticket-Specific Navigation

Dashboard ticket links may use:

    "tickets.html?id=" +
    encodeURIComponent(ticket.id)

The ticket management page retrieves the identifier:

    const ticketId = new URLSearchParams(
        window.location.search
    ).get("id");

Then retrieve:

    const ticket = getTicketById(ticketId);

If the ticket does not exist, display a suitable error or empty state.

Opening a details modal from a ticket-specific URL is optional.

### 18.6 Integration Restrictions

- Do not transmit entire ticket objects through URLs.
- Do not store sensitive information in query parameters.
- Do not hardcode ticket IDs.
- Do not duplicate ticket collections across webpages.
- Do not depend on variables declared in another HTML page.
- Do not use separate localStorage keys for different modules.
- Use relative navigation paths.

---

## 19. Cache Management and Data Synchronization

Browser asset caching and application data persistence are different mechanisms.

### 19.1 Storage Strategy

| Mechanism | Application Usage |
|---|---|
| localStorage | Persistent ticket data |
| sessionStorage | Not required for MVP |
| Browser HTTP cache | Static CSS, JS and Bootstrap assets |
| JavaScript variables | Temporary page-level data |
| Cookies | Not required |
| Cache API | Not required |
| Service workers | Not required |

Do not implement unnecessary caching systems for a one-hour challenge.

### 19.2 Source of Truth

localStorage is the persistent source of truth.

Every page should read the latest stored tickets when rendering.

Avoid keeping a permanent stale ticket array.

Incorrect pattern:

    const tickets = getTickets();

    // Never refresh this array again.

Correct pattern:

    function renderTickets() {

        const tickets = getTickets();

        // Render the latest ticket data.
    }

### 19.3 Synchronization Within the Same Page

The saveTickets() function dispatches:

    resolveiq:tickets-updated

Pages can listen to this event.

Example:

    window.addEventListener(
        "resolveiq:tickets-updated",
        renderTickets
    );

This event is dispatched after successful storage updates.

### 19.4 Synchronization Across Browser Tabs

The browser storage event can notify other same-origin tabs about localStorage changes.

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.storageArea === localStorage &&
                (
                    event.key === APP_CONFIG.STORAGE_KEY ||
                    event.key === null
                )
            ) {
                renderTickets();
            }
        }
    );

Important:

The storage event does not fire in the same document that performed the update.

Use the custom resolveiq:tickets-updated event for same-page updates.

The storage event provides refresh notifications, not transactional concurrency control.

### 19.5 Browser Back and Forward Cache

Browsers may restore a previous webpage from the back-forward cache.

A restored page can contain outdated dashboard values.

Use the pageshow event.

Dashboard:

    window.addEventListener(
        "pageshow",
        renderDashboard
    );

Management:

    window.addEventListener(
        "pageshow",
        renderTickets
    );

This refreshes data when a user navigates back to an existing page.

### 19.6 Overdue Status Refresh

Overdue conditions depend on the current time.

Recalculate them whenever pages render.

Optional automatic refresh:

    setInterval(renderDashboard, 60000);

This refreshes dashboard statistics approximately once per minute while the page is active.

The interval is optional and may be delayed by browser background-tab throttling.

The mandatory requirement is correct data whenever the page is opened or restored.

### 19.7 Recommended Dashboard Initialization

    renderDashboard();

    window.addEventListener(
        "pageshow",
        renderDashboard
    );

    window.addEventListener(
        "resolveiq:tickets-updated",
        renderDashboard
    );

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.storageArea === localStorage &&
                (
                    event.key === APP_CONFIG.STORAGE_KEY ||
                    event.key === null
                )
            ) {
                renderDashboard();
            }
        }
    );

The management developer should follow the same pattern using renderTickets().

Register event listeners only once.

Rendering functions should replace old content rather than repeatedly appending duplicate rows.

### 19.8 Static Asset Cache Busting

Use version query parameters on local CSS and JavaScript files.

Initial development:

    css/common.css?v=1

    js/storage.js?v=1

    js/components.js?v=1

After changing shared assets during final integration:

    css/common.css?v=2

    js/storage.js?v=2

    js/components.js?v=2

All three HTML pages must reference the same version of shared files.

The team lead coordinates version changes.

Do not let different pages reference different versions of shared assets.

### 19.9 Browser Cache Troubleshooting

If CSS or JavaScript changes are not visible:

1. Save the modified file.
2. Confirm the correct file path.
3. Open browser developer tools.
4. Open the Network tab.
5. Enable Disable cache while developer tools remain open.
6. Reload the webpage.
7. Verify the requested CSS and JS files return successful responses.

On Windows Chrome or Edge, use:

    Ctrl + Shift + R

A hard refresh reloads application resources but normally does not delete localStorage ticket data.

### 19.10 Storage Schema Versioning

The application uses:

    resolveiq_schema_version

Initial schema version:

    1

The team lead must maintain the same ticket schema across all branches.

Suggested initialization:

    function initializeStorageSchema() {

        const currentVersion =
            localStorage.getItem(
                APP_CONFIG.VERSION_KEY
            );

        const expectedVersion = String(
            APP_CONFIG.STORAGE_SCHEMA_VERSION
        );

        if (currentVersion === null) {

            // Validate existing data before marking
            // it as compatible with this version.

            getTickets();

            localStorage.setItem(
                APP_CONFIG.VERSION_KEY,
                expectedVersion
            );

        } else if (
            currentVersion !== expectedVersion
        ) {

            throw new Error(
                "Incompatible ticket storage version."
            );
        }
    }

For this MVP, avoid schema changes after development begins.

If the schema becomes incompatible, either migrate existing records or explicitly reset test data after confirmation.

Do not automatically delete user data.

The example initialization validates the collection format; production schema validation and migration are outside the one-hour scope.

### 19.11 Test Data Reset

Use browser developer tools to reset only ResolveIQ practice data when necessary.

    localStorage.removeItem(
        "resolveiq_tickets"
    );

    localStorage.removeItem(
        "resolveiq_schema_version"
    );

    location.reload();

Do not use:

    localStorage.clear();

That could delete unrelated data belonging to the same browser origin.

### 19.12 Storage Limitations

- localStorage is origin-specific.
- Different ports have separate storage.
- Different browsers have separate storage.
- Different browser profiles have separate storage.
- Different devices do not synchronize automatically.
- Incognito data may disappear after the private session ends.
- Simultaneous read-modify-write operations across multiple tabs can overwrite updates.
- This practice project is intended primarily for single-user operation.

---

## 20. Dashboard Page Specification

File:

    index.html

Owner:

    Developer 1

### Page Title

    Incident Dashboard

### Page Subtitle

    Monitor and manage enterprise IT incidents.

### Mandatory Components

- Shared navbar.
- Page title and subtitle.
- Create Ticket button.
- Six statistic cards.
- Shared footer.

### Optional Components

- Recent incidents table.
- Category distribution.
- View All Tickets link.

### Dashboard Card IDs

| Statistic | DOM ID | Color |
|---|---|---|
| Total Tickets | totalTickets | Primary Blue |
| Open Tickets | openTickets | Amber |
| In Progress | inProgressTickets | Purple |
| Resolved Tickets | resolvedTickets | Green |
| Critical Tickets | criticalTickets | Red |
| Overdue Tickets | overdueTickets | Dark Red |

### Rendering Function

    function renderDashboard()

Responsibilities:

1. Retrieve current tickets.
2. Calculate counts.
3. Update corresponding DOM elements.
4. Recalculate overdue incidents.
5. Render recent incidents if implemented.
6. Handle storage errors.

### Dashboard Calculations

    const tickets = getTickets();

    const stats = {
        total: tickets.length,

        open: tickets.filter(
            t => t.status === "OPEN"
        ).length,

        inProgress: tickets.filter(
            t => t.status === "IN_PROGRESS"
        ).length,

        resolved: tickets.filter(
            t => t.status === "RESOLVED"
        ).length,

        critical: tickets.filter(
            t => t.priority === "CRITICAL"
        ).length,

        overdue: tickets.filter(
            isOverdue
        ).length
    };

Critical includes all tickets with CRITICAL priority, including resolved tickets.

Overdue includes only unresolved tickets whose deadlines have passed.

Recent incidents should be sorted by createdAt in descending order.

Display at most five recent incidents.

---

## 21. Ticket Creation Page Specification

File:

    create.html

Owner:

    Developer 2

### Page Title

    Report an IT Incident

### Page Subtitle

    Submit a technical issue for classification and assignment.

### Form IDs and Validation

| Field | DOM ID | Validation |
|---|---|---|
| Form | ticketForm | Valid submission |
| Employee Name | employeeName | Required, 2–60 characters |
| Incident Title | ticketTitle | Required, 5–100 characters |
| Description | ticketDescription | Required, 10–500 characters |
| Urgency | urgency | LOW, MEDIUM or HIGH |
| Submit Button | submitTicket | Enabled for valid submission |
| Error Alert | formError | Hidden until an error occurs |

Use maxlength, minlength and required attributes where appropriate.

JavaScript must also validate trimmed values.

### Form Submission Sequence

    Submit Event
         |
    preventDefault()
         |
    Validate Inputs
         |
    Classify Incident
         |
    Calculate Priority
         |
    Assign Engineer
         |
    Calculate SLA
         |
    Generate Ticket Object
         |
    addTicket(ticket)
         |
    Redirect to tickets.html?created=1

Disable the submit button during submission to prevent accidental duplicate submission.

Restore the button if validation or storage fails.

### Automation Function Contract

File:

    js/automation.js

Functions:

    classifyTicket(title, description)

    calculatePriority(category, urgency)

    assignEngineer(category, tickets)

    calculateSLA(priority, createdAt)

Return values:

| Function | Return Type |
|---|---|
| classifyTicket | Category string |
| calculatePriority | Priority string |
| assignEngineer | Engineer name string |
| calculateSLA | ISO date string |

### Classification Rules

| Keywords | Category |
|---|---|
| vpn, wifi, wi-fi, internet, network | NETWORK |
| laptop, keyboard, battery, monitor | HARDWARE |
| application, crash, installation, software | SOFTWARE |
| password, login, locked, account | ACCESS |
| phishing, malware, suspicious, unauthorized | SECURITY |
| No match | OTHER |

Classification procedure:

- Convert title and description to lowercase.
- Count matching keywords for each category.
- Choose the highest-scoring category.
- Use a fixed tie-breaking order.

Tie-breaking order:

    SECURITY
    NETWORK
    ACCESS
    HARDWARE
    SOFTWARE

### Priority Rules

| Condition | Priority |
|---|---|
| SECURITY and HIGH urgency | CRITICAL |
| HIGH urgency | HIGH |
| MEDIUM urgency | MEDIUM |
| LOW urgency | LOW |

### Engineer Assignment

    const engineers = [
        {
            name: "Engineer A",
            skills: ["NETWORK", "SECURITY"]
        },
        {
            name: "Engineer B",
            skills: ["NETWORK", "SOFTWARE", "ACCESS"]
        },
        {
            name: "Engineer C",
            skills: ["SOFTWARE", "HARDWARE", "OTHER"]
        }
    ];

Assignment procedure:

1. Filter engineers by category.
2. Count their unresolved tickets.
3. Sort by ascending workload.
4. Break ties alphabetically.
5. Return the selected engineer.
6. Return Unassigned if no engineer is eligible.

### SLA Rules

| Priority | Duration |
|---|---|
| CRITICAL | 4 Hours |
| HIGH | 8 Hours |
| MEDIUM | 24 Hours |
| LOW | 72 Hours |

Calculate using:

    new Date(
        new Date(createdAt).getTime() +
        APP_CONFIG.SLA_HOURS[priority] *
        60 * 60 * 1000
    ).toISOString();

These are project-defined practice values.

---

## 22. Ticket Management Page Specification

File:

    tickets.html

Owner:

    Developer 3

### Page Title

    Manage Tickets

### Page Subtitle

    Review assigned incidents and update their resolution status.

### Mandatory Components

- Shared navbar.
- Ticket management table.
- Priority and status badges.
- Status update buttons.
- Shared footer.
- Empty state.
- Success and error alerts.

### DOM IDs

| Component | DOM ID |
|---|---|
| Table Body | ticketTableBody |
| Empty State | emptyState |
| Search Input | searchInput |
| Status Filter | statusFilter |
| Priority Filter | priorityFilter |
| Success Alert | ticketSuccess |
| Details Modal | ticketDetailsModal |

Search, filters and modal are optional.

### Table Columns

- Ticket ID.
- Employee name.
- Incident title.
- Category.
- Priority.
- Assigned engineer.
- Status.
- SLA deadline.
- Actions.

### Rendering Function

    function renderTickets()

Responsibilities:

1. Retrieve latest ticket data.
2. Apply search and filters if implemented.
3. Clear previous table rows.
4. Render matching tickets.
5. Apply shared badge styles.
6. Format dates using formatDate().
7. Display overdue indicators.
8. Render available status actions.
9. Handle empty and error states.

### Status Transition Contract

    OPEN
      |
      | Start
      v
    IN_PROGRESS
      |
      | Resolve
      v
    RESOLVED

| Current Status | Available Button |
|---|---|
| OPEN | Start |
| IN_PROGRESS | Resolve |
| RESOLVED | No status action |

Use:

    updateTicketStatus(
        ticketId,
        "IN_PROGRESS"
    );

or:

    updateTicketStatus(
        ticketId,
        "RESOLVED"
    );

Invalid transitions must return false.

Display success only when the update succeeds.

Use the shared rendering event to refresh the table after a successful storage update.

### Search Contract

Optional search should match:

- Ticket ID.
- Employee name.
- Incident title.
- Assigned engineer.

Search must be case-insensitive.

### Filter Contract

Optional status options:

    ALL
    OPEN
    IN_PROGRESS
    RESOLVED

Optional priority options:

    ALL
    LOW
    MEDIUM
    HIGH
    CRITICAL

Search and filters should be applied to fresh ticket data.

---

## 23. JavaScript Coding Standards

All developers must follow consistent coding conventions.

| Standard | Convention |
|---|---|
| Variables | camelCase |
| Functions | camelCase |
| Constants | UPPER_SNAKE_CASE |
| CSS classes | kebab-case |
| JavaScript filenames | lowercase |
| HTML IDs | camelCase |
| Indentation | 4 spaces |
| String quotes | Double quotes where practical |
| Equality | Strict equality, === |
| Variable declarations | const and let |
| Date storage | ISO strings |
| Enum values | Uppercase strings |

### Additional Rules

- Avoid var.
- Use descriptive function names.
- Keep reusable logic in shared files.
- Do not duplicate utility functions.
- Do not modify global configuration objects.
- Avoid deeply nested conditions.
- Handle null values.
- Check return values of storage operations.
- Avoid unnecessary global variables.
- Do not leave excessive debugging logs.
- Use textContent for user-provided data.
- Do not insert unsanitized user inputs through innerHTML.
- Use addEventListener instead of inline onclick handlers where practical.

---

## 24. HTML and Accessibility Standards

All pages must contain:

- HTML5 DOCTYPE declaration.
- lang attribute.
- UTF-8 charset.
- Viewport meta tag.
- Descriptive page title.
- Semantic main element.
- Meaningful headings.
- Associated form labels.
- Accessible buttons.
- Visible keyboard focus states.

Use buttons for actions.

Use anchor elements for navigation.

Do not use placeholder text as a replacement for labels.

Priority and status indicators must contain text rather than relying only on color.

Use aria-current="page" for the active navigation link.

Use aria-live or an appropriate alert role for important dynamic status messages.

Table headers should use semantic th elements.

---

## 25. Team Responsibilities and File Ownership

### Developer 1 — Dashboard and Shared Design

Branch:

    feature/dashboard

Responsibilities:

- Implement common.css design system.
- Implement shared navbar and footer.
- Build dashboard webpage.
- Implement statistic calculations.
- Implement dashboard refresh events.
- Maintain responsive design.

Owned files:

    index.html
    css/common.css
    css/dashboard.css
    js/components.js
    js/dashboard.js

Critical dependency:

The common design system and component contract must be shared with the other developers immediately.

### Developer 2 — Ticket Creation and Automation

Branch:

    feature/ticket-creation

Responsibilities:

- Build ticket submission form.
- Implement validation.
- Implement classification.
- Implement priority rules.
- Implement engineer assignment.
- Implement SLA calculations.
- Generate ticket objects.
- Persist tickets.
- Redirect after successful creation.

Owned files:

    create.html
    css/create.css
    js/create.js
    js/automation.js

Critical dependency:

Must use the shared ticket schema, configuration and storage functions.

### Developer 3 — Ticket Management and Integration

Branch:

    feature/ticket-management

Responsibilities:

- Prepare initial repository.
- Maintain config.js.
- Maintain storage.js.
- Maintain utils.js.
- Build management page.
- Implement table rendering.
- Implement status transitions.
- Implement synchronization.
- Review pull requests.
- Merge branches.
- Verify shared styling and script versions.

Owned files:

    tickets.html
    css/tickets.css
    js/tickets.js
    README.md

Shared setup ownership:

    js/config.js
    js/storage.js
    js/utils.js
    .gitignore

Shared setup files should be placed in main before all three feature branches are created.

---

## 26. GitHub Branching Strategy

Maintain four initial branches.

    main
      |
      |-- feature/dashboard
      |
      |-- feature/ticket-creation
      |
      |-- feature/ticket-management

| Branch | Owner | Purpose |
|---|---|---|
| main | Team Lead | Integrated application |
| feature/dashboard | Developer 1 | Dashboard and shared UI |
| feature/ticket-creation | Developer 2 | Forms and automation |
| feature/ticket-management | Developer 3 | Management and integration |

Do not maintain an additional develop branch for this one-hour challenge.

Every feature branch must originate from the same initial main branch.

---

## 27. Step 1 — Repository Initialization

Responsible: Team Lead.

Create an empty GitHub repository.

Invite both collaborators through:

    Repository
        → Settings
        → Collaborators
        → Add people

Both developers must accept their invitations.

Use individual accounts and authentication credentials.

### Initial Project Setup

For WSL Ubuntu or Bash:

    mkdir ResolveIQ
    cd ResolveIQ

    git init
    git branch -M main

    mkdir -p css js assets/images assets/vendor

    touch index.html create.html tickets.html

    touch css/common.css
    touch css/dashboard.css
    touch css/create.css
    touch css/tickets.css

    touch js/config.js
    touch js/storage.js
    touch js/utils.js
    touch js/components.js
    touch js/dashboard.js
    touch js/create.js
    touch js/automation.js
    touch js/tickets.js

    touch README.md .gitignore

### Initialize Shared Foundation

Before creating individual branches:

1. Add config.js.
2. Add storage.js.
3. Add utils.js.
4. Agree on design tokens.
5. Add the common HTML skeleton to all pages.
6. Define navbar and footer placeholders.
7. Confirm Bootstrap version.
8. Finalize the ticket schema.
9. Add this README.

If shared component implementation is not ready, provide temporary component stubs and the agreed function names.

### Initial Commit

    git add .

    git commit -m "chore: initialize shared application foundation"

    git remote add origin REPOSITORY_URL

    git push -u origin main

Replace REPOSITORY_URL with the actual authorized repository URL.

Complete this preparation before the timed session if permitted.

---

## 28. Step 2 — Create Individual Branches

### Developer 1

    git clone REPOSITORY_URL

    cd ResolveIQ

    git switch -c feature/dashboard

### Developer 2

    git clone REPOSITORY_URL

    cd ResolveIQ

    git switch -c feature/ticket-creation

### Developer 3

    git switch main

    git pull --ff-only origin main

    git switch -c feature/ticket-management

Verify the current branch:

    git branch --show-current

Developers should configure repository-specific Git identities using their own verified GitHub email addresses.

    git config user.name "YOUR_NAME"

    git config user.email "YOUR_EMAIL"

---

## 29. Step 3 — Finalize Integration Contracts

Duration: Minute 0–5.

The team must confirm:

- Bootstrap version.
- Shared font family.
- Global color palette.
- Responsive breakpoints.
- Navbar and footer.
- Shared CSS classes.
- Page titles.
- Page routes.
- Storage key.
- Ticket schema.
- Status and priority enums.
- Shared function names.
- DOM IDs.
- Script loading order.
- File ownership.
- Cache version.
- Final merge sequence.

Do not independently change these contracts after development begins.

---

## 30. Step 4 — Parallel Development

Duration: Minute 5–40.

### Minutes 5–15: Structure and Shared Styling

Developer 1:

- Complete common.css.
- Implement components.js.
- Build dashboard cards.
- Implement responsive layout.

Developer 2:

- Create ticket submission form.
- Add Bootstrap input controls.
- Implement field validation.
- Use the common page template.

Developer 3:

- Verify storage and utility functions.
- Build the management table.
- Add required DOM IDs.
- Configure empty-state container.

### Minutes 15–25: Core JavaScript

Developer 1:

- Implement renderDashboard().
- Calculate six statistics.
- Update dashboard DOM elements.

Developer 2:

- Implement classification.
- Implement priority calculation.
- Generate unique ticket IDs.

Developer 3:

- Implement renderTickets().
- Display stored ticket objects.
- Apply shared status and priority classes.

### Minutes 25–35: Complete Functionality

Developer 1:

- Add overdue calculations.
- Implement refresh event listeners.
- Add recent incidents if time permits.

Developer 2:

- Implement engineer assignment.
- Implement SLA calculation.
- Save ticket data.
- Implement redirect.

Developer 3:

- Implement status update actions.
- Implement storage synchronization.
- Add optional search and filters.

### Minutes 35–40: Individual Testing

Developer 1:

- Verify card values.
- Verify zero-data states.
- Verify responsive layout.

Developer 2:

- Verify validation.
- Verify classification.
- Verify storage.
- Verify redirect.

Developer 3:

- Verify table rendering.
- Verify valid status transitions.
- Verify updates remain after refresh.
- Verify synchronization events.

Stop implementing new features at minute 40.

---

## 31. Step 5 — Commit and Push

### Developer 1

    git status

    git add index.html \
        css/common.css \
        css/dashboard.css \
        js/components.js \
        js/dashboard.js

    git commit -m "feat: implement dashboard and shared design system"

    git push -u origin feature/dashboard

### Developer 2

    git status

    git add create.html \
        css/create.css \
        js/create.js \
        js/automation.js

    git commit -m "feat: implement ticket creation and automation"

    git push -u origin feature/ticket-creation

### Developer 3

    git status

    git add tickets.html \
        css/tickets.css \
        js/tickets.js

    git commit -m "feat: implement ticket management and synchronization"

    git push -u origin feature/ticket-management

Stage additional shared files only if intentionally modified by their authorized owner.

Never force push shared branches.

---

## 32. Step 6 — Pull Requests and Branch Integration

Duration: Minutes 40–50.

Each developer creates a pull request with:

    Base: main

    Compare: Assigned feature branch

Recommended merge order:

    feature/dashboard
          |
          v
        main
          |
          v
    Merge feature/ticket-creation
          |
          v
    Merge feature/ticket-management
          |
          v
    Final Integrated Application

The dashboard branch is merged first because it provides the common styling and reusable components.

Before merging another branch:

    git fetch origin

    git merge origin/main

Resolve conflicts if necessary.

Commit and push integration fixes.

After all pull requests are merged:

    git switch main

    git pull --ff-only origin main

### Shared Component Integration Checklist

The team lead verifies:

- All three HTML pages load identical Bootstrap versions.
- All three pages load common.css.
- All three pages load config.js.
- All three pages load storage.js.
- All three pages load utils.js.
- All three pages load components.js.
- All three pages have navbar and footer placeholders.
- Shared script loading order is correct.
- Page-specific scripts are correct.
- All pages use the correct data-page attribute.
- Shared CSS and JavaScript version parameters match.
- Relative navigation links work.
- No shared functions are duplicated.
- No page uses a different storage key.

---

## 33. Step 7 — Merge Conflict Handling

If a pull request has conflicts:

    git switch YOUR_FEATURE_BRANCH

    git fetch origin

    git merge origin/main

Inspect conflicting files:

    git status

Resolve conflicts with the responsible file owner.

Stage resolved files:

    git add RESOLVED_FILE

    git commit -m "fix: resolve integration conflicts"

    git push

To cancel an unfinished merge:

    git merge --abort

Important rules:

- Do not blindly accept incoming changes.
- Do not overwrite another developer's files.
- Do not force push main.
- Preserve shared function contracts.
- Communicate changes to shared files immediately.

---

## 34. Step 8 — Run Integrated Application

No npm installation or backend configuration is required.

### Method 1: VS Code Live Server

Open the project root and start Live Server using index.html.

### Method 2: Python Local Server

    cd ResolveIQ

    python3 -m http.server 5500

Application URLs:

| Page | URL |
|---|---|
| Dashboard | http://localhost:5500/index.html |
| Create Ticket | http://localhost:5500/create.html |
| Manage Tickets | http://localhost:5500/tickets.html |

All pages must run on the same origin.

Example of inconsistent origins:

    http://localhost:5500

    http://127.0.0.1:5500

These can have separate localStorage data because the hostnames differ.

Choose one hostname and port for the entire demonstration.

Do not open individual HTML files directly through file:// URLs.

---

## 35. Step 9 — End-to-End Testing

Duration: Minutes 50–55.

### Functional Test Cases

| Scenario | Expected Result |
|---|---|
| No stored tickets | Dashboard shows zero |
| Submit invalid form | Submission rejected |
| Create network incident | Category NETWORK |
| Create high-urgency security incident | Priority CRITICAL |
| Create two network incidents with empty storage | Workload distributed between eligible engineers |
| Create valid ticket | Ticket persisted |
| Successful creation | Redirect to tickets.html |
| Click Start | Status changes to IN_PROGRESS |
| Click Resolve | Status changes to RESOLVED |
| Invalid status transition | Update rejected |
| Refresh webpage | Existing tickets remain |
| Return to dashboard | Statistics reflect latest state |
| Use browser Back button | Data recalculated |
| Open another same-origin tab | Changes reflected through storage events |
| Deadline passes | Ticket marked overdue on refresh or render |
| Missing ticket ID | Appropriate empty or error state |

### UI Consistency Test Cases

- Same navbar across all three pages.
- Same footer across all three pages.
- Same font family.
- Same page background.
- Same heading dimensions.
- Same button styles.
- Same border radius.
- Same card styling.
- Same status badge colors.
- Same priority badge colors.
- Same date display format.
- Same page padding.
- Responsive navigation works.
- Tables scroll horizontally when necessary.
- No unexpected horizontal page overflow.

### Browser Cache Test Cases

- Shared CSS changes appear on every page.
- Shared JavaScript changes appear on every page.
- All shared asset versions match.
- Browser console contains no uncaught JavaScript errors.
- Network tab contains no missing local CSS or JS files.
- Reloading resources does not delete stored tickets.
- Browser Back navigation does not display stale dashboard counts.

### Security Test Case

Enter the following as a ticket title:

    <b>Example Ticket</b>

Expected:

The text is displayed literally rather than being interpreted as HTML.

This verifies safe rendering of user-provided content.

---

## 36. Step 10 — Final Demonstration

Duration: Minutes 55–60.

Demonstration sequence:

1. Open the dashboard.
2. Show the common design system.
3. Navigate to Create Ticket.
4. Submit a VPN-related incident.
5. Display automatically assigned category and priority.
6. Display assigned engineer and SLA deadline.
7. Verify navigation to Manage Tickets.
8. Change status to IN_PROGRESS.
9. Change status to RESOLVED.
10. Return to the dashboard.
11. Verify updated statistics.
12. Refresh the browser.
13. Demonstrate persistent ticket data.
14. Show consistent UI across all three webpages.
15. Show merged GitHub pull requests and individual contributions.

---

## 37. Complete 60-Minute Schedule

| Time | Developer 1 | Developer 2 | Developer 3 |
|---|---|---|---|
| 00–05 | Confirm design system | Confirm data contract | Confirm repository and shared files |
| 05–15 | Common UI and cards | Ticket form | Management table |
| 15–25 | Dashboard logic | Classification and priority | Dynamic rendering |
| 25–35 | Refresh and responsive UI | Assignment and SLA | Status updates and synchronization |
| 35–40 | Individual testing | Individual testing | Individual testing |
| 40–45 | Push and PR | Push and PR | Review shared interfaces |
| 45–50 | Integration fixes | Integration fixes | Merge branches |
| 50–55 | Visual verification | Functional testing | Cache and integration testing |
| 55–60 | Demonstration | Demonstration | Final presentation |

Time allocation:

- Setup and coordination: 5 minutes.
- Parallel development: 35 minutes.
- Pull requests and integration: 10 minutes.
- Testing: 5 minutes.
- Demonstration: 5 minutes.

This schedule assumes the detailed shared foundation is prepared before the challenge when permitted. Building every shared utility and optional component from scratch during the first five minutes may be unrealistic.

---

## 38. Emergency Fallback Strategy

| Issue | Immediate Solution |
|---|---|
| Bootstrap CDN unavailable | Use local Bootstrap files |
| Shared navbar incomplete | Use agreed static navbar template |
| Complex styling | Use Bootstrap utility classes |
| Shared component unavailable during development | Use temporary placeholder |
| Classification incomplete | Use simple keyword matching |
| Workload algorithm incomplete | Use fixed category-based assignment |
| Search incomplete | Display all tickets |
| Modal incomplete | Display details in table |
| Stale data | Re-read localStorage and re-render |
| CSS changes not visible | Disable browser cache and reload |
| JavaScript missing | Verify script path and loading order |
| Storage appears empty | Verify hostname, protocol and port |
| Invalid JSON | Display storage error; do not silently delete data |
| Merge conflict | Resolve through file owner |
| Time insufficient | Complete mandatory ticket lifecycle |

Mandatory demonstration workflow:

    Create Ticket
         |
         v
    Store Ticket
         |
         v
    Display Ticket
         |
         v
    Update Ticket Status
         |
         v
    Refresh Dashboard

Do not sacrifice this workflow for animations, charts, modals or decorative features.

---

## 39. Collaboration Rules

### Shared Design

- Use the same typography.
- Use the same CSS design tokens.
- Use the same Bootstrap version.
- Use the shared navbar and footer.
- Use shared component dimensions.
- Do not override common CSS globally.

### Shared Data

- Use one ticket schema.
- Use one localStorage collection.
- Use shared storage functions.
- Use identical status and priority values.
- Use consistent date formatting.
- Retrieve fresh data when rendering.

### GitHub

- Work on assigned feature branches.
- Respect file ownership.
- Commit meaningful changes.
- Review pull requests.
- Do not force push shared branches.
- Do not share authentication tokens.
- Communicate shared changes before committing.

### Time Management

- Finalize contracts before coding.
- Develop independently using fictional sample data.
- Stop adding new features after minute 40.
- Reserve the final 20 minutes for integration, testing and demonstration.

---

## 40. Final Completion Checklist

### Shared Foundation

- [ ] Project structure created.
- [ ] Bootstrap version fixed.
- [ ] Design tokens finalized.
- [ ] Common CSS implemented.
- [ ] Shared configuration implemented.
- [ ] Storage functions implemented.
- [ ] Shared utilities implemented.
- [ ] Navbar and footer implemented.
- [ ] Common HTML template followed.

### Dashboard

- [ ] Six statistic cards implemented.
- [ ] Statistics calculated dynamically.
- [ ] Empty state implemented.
- [ ] Overdue calculations implemented.
- [ ] Refresh and synchronization events implemented.
- [ ] Responsive card layout verified.

### Ticket Creation

- [ ] Form created.
- [ ] Input validation implemented.
- [ ] Category calculated.
- [ ] Priority calculated.
- [ ] Engineer assigned.
- [ ] SLA deadline generated.
- [ ] Ticket persisted.
- [ ] Redirect implemented.

### Ticket Management

- [ ] Ticket table implemented.
- [ ] Data retrieved from shared storage.
- [ ] Priority and status badges applied.
- [ ] Status transitions implemented.
- [ ] Updates persisted.
- [ ] Synchronization implemented.
- [ ] Empty and error states handled.

### Integration

- [ ] All feature branches merged.
- [ ] Shared navbar consistent.
- [ ] Shared footer consistent.
- [ ] Colors and typography consistent.
- [ ] Shared script versions consistent.
- [ ] All navigation links functional.
- [ ] Data synchronized between webpages.
- [ ] Browser refresh tested.
- [ ] Browser Back navigation tested.
- [ ] Browser console checked.
- [ ] Complete workflow demonstrated.

---

## 41. Security and Limitations

- This is a frontend-only practice application.
- No actual authentication or authorization is implemented.
- Use fictional employees and engineers.
- Do not store personal or confidential organizational information.
- Use textContent for user-provided data.
- Browser storage can be modified or deleted manually.
- Client-side validation is not production-grade security.
- localStorage does not provide reliable concurrent transactions across tabs.
- No centralized database or multi-device synchronization is implemented.
- Rule-based classification is not artificial intelligence.
- SLA durations are educational project values.
- No service worker or offline application cache is required.

---

## 42. Expected Learning Outcomes

- HTML5 semantic structure.
- CSS design systems.
- Bootstrap responsive layouts.
- Reusable UI components.
- JavaScript business logic.
- Form validation.
- DOM manipulation.
- Shared application configuration.
- Browser storage.
- Cross-page communication.
- Browser cache management.
- Event-based synchronization.
- Git feature branches.
- Pull requests.
- Conflict resolution.
- Collaborative frontend architecture.
- Time-constrained enterprise application development.

---

## 43. Disclaimer

ResolveIQ is an independent educational practice project inspired by enterprise IT service management requirements.

It is not an official HCLTech product or assessment specification.

All functionality described in this README represents proposed implementation requirements until developed and tested.

The project is intended to demonstrate HTML, CSS, JavaScript, Bootstrap and collaborative development skills within a one-hour practice challenge.