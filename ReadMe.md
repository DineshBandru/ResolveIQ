# **ResolveIQ — IT Incident Management System**

> Frontend-only enterprise application for a 60-minute collaborative development challenge involving three developers.

## **1. Project Overview**

| Parameter        | Specification                                    |
| ---------------- | ------------------------------------------------ |
| Project          | ResolveIQ                                        |
| Domain           | Enterprise IT Service Management                 |
| Duration         | 60 minutes                                       |
| Team Size        | 3 Developers                                     |
| Technologies     | HTML5, CSS3, Bootstrap 5.3.3, Vanilla JavaScript |
| Architecture     | Three interconnected webpages                    |
| Data Persistence | Browser localStorage                             |
| Theme            | Enterprise Light Theme                           |

**Restrictions:** No backend, databases, React, Angular, Node.js, APIs or additional frameworks.

## **2. Problem Statement**

Develop an enterprise IT incident management application that allows employees to report technical issues, automatically categorizes incidents, assigns engineers, tracks resolution status and displays incident statistics through a centralized dashboard.

All functionality must be implemented using frontend technologies.

## **3. Folder Structure**

Each developer owns exactly one HTML, CSS and JavaScript file.

```
ResolveIQ/
│
├── index.html
├── create.html
├── tickets.html
│
├── css/
│   ├── dashboard.css
│   ├── create.css
│   └── tickets.css
│
├── js/
│   ├── dashboard.js
│   ├── create.js
│   └── tickets.js
│
└── README.md
```

## **4. Team Responsibilities**

**Developer 1 — Dashboard & Shared UI**

Branch: feature/dashboard

- index.html
- css/dashboard.css
- js/dashboard.js

Responsibilities: Shared CSS, navbar, footer, dashboard statistics and shared storage functions.

**Developer 2 — Ticket Creation**

Branch: feature/ticket-creation

- create.html
- css/create.css
- js/create.js

Responsibilities: Ticket form, validation, classification, priority, engineer assignment and SLA calculation.

**Developer 3 — Ticket Management & Integration**

Branch: feature/ticket-management

- tickets.html
- css/tickets.css
- js/tickets.js

Responsibilities: Ticket table, status updates, search, filtering, branch integration and final testing.

## **5. Global UI Design Standards**

**All developers must strictly follow the same design system.**

### **5.1 Color Palette**

| Color         | HEX     | Usage                  |
| ------------- | ------- | ---------------------- |
| Primary       | #2563EB | Buttons, links         |
| Primary Hover | #1D4ED8 | Hover effects          |
| Navbar        | #0F172A | Navbar and footer      |
| Background    | #F1F5F9 | Page background        |
| Surface       | #FFFFFF | Cards and forms        |
| Text          | #0F172A | Headings and body      |
| Muted         | #64748B | Secondary text         |
| Border        | #E2E8F0 | Borders                |
| Success       | #16A34A | Resolved               |
| Warning       | #D97706 | High priority          |
| Danger        | #DC2626 | Critical incidents     |
| Progress      | #7C3AED | In progress            |
| Information   | #0369A1 | Informational elements |

### **5.2 Typography**

Use the same font family across all pages.

```
font-family: system-ui, -apple-system,
             "Segoe UI", sans-serif;
```

| Element         | Font Size | Weight |
| --------------- | --------- | ------ |
| Brand name      | 22px      | 700    |
| Page heading    | 28px      | 700    |
| Section heading | 22px      | 600    |
| Card heading    | 18px      | 600    |
| Dashboard count | 32px      | 700    |
| Body text       | 16px      | 400    |
| Navigation      | 14px      | 500    |
| Buttons         | 14px      | 500    |
| Form labels     | 14px      | 600    |
| Table content   | 14px      | 400    |
| Badges          | 12px      | 600    |
| Footer          | 13px      | 400    |

Body line height: `1.5`

Heading line height: `1.25`

### **5.3 Component Dimensions**

| Component                     | Standard |
| ----------------------------- | -------- |
| Maximum content width         | 1320px   |
| Navbar minimum height         | 64px     |
| Footer minimum height         | 64px     |
| Desktop page padding          | 24px     |
| Mobile page padding           | 16px     |
| Card padding                  | 24px     |
| Card border radius            | 12px     |
| Button border radius          | 8px      |
| Input border radius           | 8px      |
| Button minimum height         | 44px     |
| Input minimum height          | 44px     |
| Textarea minimum height       | 120px    |
| Dashboard card minimum height | 120px    |
| Form maximum width            | 760px    |
| Table cell padding            | 12px     |
| Badge border radius           | 6px      |
| Component gap                 | 16px     |
| Section gap                   | 24px     |

Standard card shadow:

```
box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
```

## **6. Expected UI Appearance**

The following layouts are the common visual reference for all three developers.

Page 1 — Dashboard (illustrative data)

Page 2 — Ticket Creation

Page 3 — Ticket Management (simplified preview)

## **7. Common CSS Configuration**

**Owner: Developer 1**

To avoid additional files, `dashboard.css` acts as the common stylesheet and dashboard stylesheet.

All three HTML files must import it.

```
:root {
    --primary: #2563EB;
    --primary-hover: #1D4ED8;
    --navbar: #0F172A;
    --background: #F1F5F9;
    --surface: #FFFFFF;
    --text: #0F172A;
    --muted: #64748B;
    --border: #E2E8F0;
    --success: #16A34A;
    --warning: #D97706;
    --danger: #DC2626;
    --progress: #7C3AED;
}

body {
    font-family: system-ui, -apple-system,
                 "Segoe UI", sans-serif;
    background: var(--background);
    color: var(--text);
    font-size: 16px;
    line-height: 1.5;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

main {
    flex: 1;
}

.app-container {
    width: 100%;
    max-width: 1320px;
    margin: auto;
    padding: 24px;
}

.app-navbar,
.app-footer {
    background: var(--navbar);
    color: white;
    min-height: 64px;
}

.app-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    text-align: center;
}

.app-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px
                rgba(15, 23, 42, 0.06);
}

.page-title {
    font-size: 28px;
    font-weight: 700;
}

.page-subtitle {
    font-size: 14px;
    color: var(--muted);
    margin-bottom: 24px;
}

.btn,
.form-control,
.form-select {
    min-height: 44px;
    border-radius: 8px;
    font-size: 14px;
}

.btn-primary {
    --bs-btn-bg: var(--primary);
    --bs-btn-border-color: var(--primary);
    --bs-btn-hover-bg: var(--primary-hover);
    --bs-btn-hover-border-color: var(--primary-hover);
}

@media (max-width: 767px) {
    .app-container,
    .app-card {
        padding: 16px;
    }

    .page-title {
        font-size: 24px;
    }
}
```

Developers 2 and 3 must not redefine global CSS variables, body styling, fonts, buttons or common components.

Scope page-specific styles using:

```
.dashboard-page .stat-card { }

.create-page .ticket-form { }

.tickets-page .ticket-table { }
```

## **8. Common HTML Template**

Every developer must follow this structure.

```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1">

    <title>ResolveIQ | Page Name</title>

    <link rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">

    <link rel="stylesheet"
          href="css/dashboard.css?v=1">

    <!-- Page-specific CSS for Developer 2 or 3 -->
</head>

<body class="PAGE-page" data-page="PAGE">

    <div id="app-navbar"></div>

    <main class="app-container">

        <h1 class="page-title">Page Title</h1>

        <p class="page-subtitle">
            Page Description
        </p>

        <!-- Page-specific content -->

    </main>

    <div id="app-footer"></div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js">
    </script>

    <script src="js/dashboard.js?v=1"></script>

    <!-- Page-specific JS for Developer 2 or 3 -->

</body>
</html>
```

### **Import Configuration**

| Page         | CSS Loading Order                     | JS Loading Order                    |
| ------------ | ------------------------------------- | ----------------------------------- |
| index.html   | Bootstrap, dashboard.css              | Bootstrap, dashboard.js             |
| create.html  | Bootstrap, dashboard.css, create.css  | Bootstrap, dashboard.js, create.js  |
| tickets.html | Bootstrap, dashboard.css, tickets.css | Bootstrap, dashboard.js, tickets.js |

### **Page Identifiers**

| Page           | Body Class     | data-page |
| -------------- | -------------- | --------- |
| Dashboard      | dashboard-page | dashboard |
| Create Ticket  | create-page    | create    |
| Manage Tickets | tickets-page   | tickets   |

Dashboard-specific JavaScript must execute only on the dashboard.

```
if (document.body.dataset.page === "dashboard") {
    renderDashboard();
}
```

## **9. Common Components**

Developer 1 implements the navbar and footer inside `dashboard.js`. Other developers must reuse them.

### **Navbar**

| Component      | Destination  |
| -------------- | ------------ |
| ResolveIQ Logo | index.html   |
| Dashboard      | index.html   |
| Create Ticket  | create.html  |
| Manage Tickets | tickets.html |

Use Bootstrap responsive navbar with active page highlighting.

### **Footer**

```
ResolveIQ | Enterprise IT Incident Management
```

### **Buttons**

| Action                 | Bootstrap Class           |
| ---------------------- | ------------------------- |
| Primary action         | btn btn-primary           |
| Cancel / Back          | btn btn-outline-secondary |
| Resolve                | btn btn-success           |
| Delete, if implemented | btn btn-danger            |

### **Priority Badges**

**LOW**

**MEDIUM**

**HIGH**

**CRITICAL**

| Priority | Background | Text    |
| -------- | ---------- | ------- |
| Low      | #F1F5F9    | #475569 |
| Medium   | #DBEAFE    | #1E40AF |
| High     | #FEF3C7    | #92400E |
| Critical | #FEE2E2    | #B91C1C |

### **Status Badges**

**OPEN**

**IN PROGRESS**

**RESOLVED**

**OVERDUE**

Badge font size: `12px`, weight: `600`, radius: `6px`.

## **10. Page Specifications**

### **Developer 1 — Dashboard**

**Page:** `index.html`

**Title:** Incident Dashboard

Required components:

- Common navbar and footer.
- Create Ticket button.
- Six dynamic statistic cards.
- Responsive grid.
- Latest statistics from localStorage.

| Card             | DOM ID            |
| ---------------- | ----------------- |
| Total Tickets    | totalTickets      |
| Open Tickets     | openTickets       |
| In Progress      | inProgressTickets |
| Resolved Tickets | resolvedTickets   |
| Critical Tickets | criticalTickets   |
| Overdue Tickets  | overdueTickets    |

Bootstrap grid:

```
<div class="row g-3">
    <div class="col-12 col-sm-6 col-lg-4">
        <div class="app-card">
            <!-- Statistic -->
        </div>
    </div>
</div>
```

### **Developer 2 — Ticket Creation**

**Page:** `create.html`

**Title:** Report an IT Incident

| Input          | DOM ID            | Validation                  |
| -------------- | ----------------- | --------------------------- |
| Employee name  | employeeName      | Required, 2–60 characters   |
| Incident title | ticketTitle       | Required, 5–100 characters  |
| Description    | ticketDescription | Required, 10–500 characters |
| Urgency        | urgency           | LOW, MEDIUM, HIGH           |
| Form           | ticketForm        | Valid submission            |

Automatic classification:

| Keywords                  | Category |
| ------------------------- | -------- |
| VPN, WiFi, Internet       | NETWORK  |
| Laptop, Battery, Keyboard | HARDWARE |
| Application, Crash        | SOFTWARE |
| Password, Login           | ACCESS   |
| Malware, Phishing         | SECURITY |
| No match                  | OTHER    |

Use highest keyword match count, with security taking precedence in ties.

| Condition               | Priority | SLA      |
| ----------------------- | -------- | -------- |
| Security + High urgency | CRITICAL | 4 hours  |
| High urgency            | HIGH     | 8 hours  |
| Medium urgency          | MEDIUM   | 24 hours |
| Low urgency             | LOW      | 72 hours |

Engineer assignment:

| Engineer   | Specialization            |
| ---------- | ------------------------- |
| Engineer A | Network, Security         |
| Engineer B | Network, Software, Access |
| Engineer C | Software, Hardware, Other |

Choose the eligible engineer with the fewest unresolved tickets.

After successful submission:

```
window.location.href = "tickets.html?created=1";
```

### **Developer 3 — Ticket Management**

**Page:** `tickets.html`

**Title:** Manage Tickets

Required table columns:

```
ID | Employee | Incident | Category | Priority
   | Engineer | Status | Deadline | Actions
```

Use the following container:

```
<div class="table-responsive">
    <table class="table table-hover">
        <tbody id="ticketTableBody"></tbody>
    </table>
</div>
```

Status lifecycle:

Search, filters and details modals are optional.

## **11. Shared Data Format**

All three pages must use the same browser localStorage key:

```
"resolveiq_tickets"
```

Ticket object structure:

```
{
    id: "TKT-001",
    employeeName: "Employee A",
    title: "VPN Failure",
    description: "Unable to connect to office VPN",
    urgency: "HIGH",
    category: "NETWORK",
    priority: "HIGH",
    assignedTo: "Engineer A",
    status: "OPEN",
    createdAt: "2026-12-07T10:00:00.000Z",
    dueAt: "2026-12-07T18:00:00.000Z"
}
```

### **Shared Storage Functions**

Developer 1 implements these functions in `dashboard.js`. All developers must reuse them.

```
function getTickets() {
    return JSON.parse(
        localStorage.getItem("resolveiq_tickets") || "[]"
    );
}

function saveTickets(tickets) {
    localStorage.setItem(
        "resolveiq_tickets",
        JSON.stringify(tickets)
    );
}

function addTicket(ticket) {
    const tickets = getTickets();
    tickets.push(ticket);
    saveTickets(tickets);
}

function updateTicketStatus(id, status) {
    const tickets = getTickets();
    const ticket = tickets.find(t => t.id === id);

    const transitions = {
        OPEN: "IN_PROGRESS",
        IN_PROGRESS: "RESOLVED"
    };

    if (!ticket || transitions[ticket.status] !== status)
        return false;

    ticket.status = status;
    saveTickets(tickets);
    return true;
}
```

Generate unique IDs using:

```
const id = "TKT-" + crypto.randomUUID();
```

Use localhost or HTTPS for this ID-generation method.

**Do not change property names, enum values or storage keys independently.** Handle storage errors using `try...catch`.

## **12. Cross-Page Integration**

| Source         | Action              | Destination            |
| -------------- | ------------------- | ---------------------- |
| Dashboard      | Create Ticket       | create.html            |
| Dashboard      | View Tickets        | tickets.html           |
| Create Ticket  | Submit successfully | tickets.html?created=1 |
| Create Ticket  | Cancel              | index.html             |
| Manage Tickets | New Ticket          | create.html            |
| Manage Tickets | Dashboard           | index.html             |

All navigation must use relative paths.

## **13. Cache and Data Synchronization**

Each page must retrieve fresh data from localStorage when rendered.

Dashboard:

```
window.addEventListener("pageshow", renderDashboard);

window.addEventListener("storage", renderDashboard);
```

Management:

```
window.addEventListener("pageshow", renderTickets);

window.addEventListener("storage", renderTickets);
```

After updating a ticket on the management page, call `renderTickets()` directly.

Additional rules:

- Do not maintain permanently cached ticket arrays.
- Clear previous table rows before rendering.
- Use the same localhost address and port.
- Use `Ctrl + Shift + R` if CSS changes are not visible.
- Maintain identical version parameters for shared assets.
- Change `?v=1` to `?v=2` across all pages when updating shared assets during integration.
- Never use `localStorage.clear()` automatically.

Browser localStorage persists across normal page refreshes but does not synchronize between developers' devices.

## **14. Responsive Design**

| Device                | Width           | Dashboard Columns |
| --------------------- | --------------- | ----------------- |
| Mobile                | Below 576px     | 1                 |
| Tablet / Small screen | 576–991px       | 2                 |
| Desktop               | 992px and above | 3                 |

Navbar must collapse on smaller screens. Forms must remain centered and tables must support horizontal scrolling without overflowing the entire webpage.

## **15. GitHub Branching Strategy**

### **Start Development**

```
git clone REPOSITORY_URL
cd ResolveIQ
git switch -c YOUR_FEATURE_BRANCH
```

### **Push Changes**

```
git add .
git commit -m "feat: implement assigned page"
git push -u origin YOUR_FEATURE_BRANCH
```

### **Sync Before Integration**

```
git fetch origin
git merge origin/main
```

### **Merge Order**

1. `feature/dashboard`
2. `feature/ticket-creation`
3. `feature/ticket-management`

After merging all pull requests:

```
git switch main
git pull origin main
```

Do not modify another developer's files without communication. Never force-push shared branches.

## **16. Complete 60-Minute Development Schedule**

Planning and contract finalization

00–05 min

Parallel frontend development

05–40 min

GitHub integration

40–50 min

Testing

50–55 min

Demonstration

55–60 min

| Time  | Developer 1         | Developer 2                | Developer 3         |
| ----- | ------------------- | -------------------------- | ------------------- |
| 00–05 | Shared design       | Data format                | Repository setup    |
| 05–15 | Navbar, CSS, cards  | Form structure             | Table structure     |
| 15–25 | Dashboard logic     | Validation, classification | Ticket rendering    |
| 25–35 | Shared functions    | Assignment, SLA, storage   | Status updates      |
| 35–40 | Individual testing  | Individual testing         | Individual testing  |
| 40–50 | Push and fixes      | Push and fixes             | Merge branches      |
| 50–55 | UI testing          | Form testing               | Integration testing |
| 55–60 | Final demonstration | Final demonstration        | Final demonstration |

**Stop adding new features after minute 40.** Share the initial CSS and storage function contracts during the first five minutes so developers can work independently.

## **17. Final Testing Checklist**

## **Integration checklist**

0/14 completed

All three pages use the same Bootstrap version.

Navbar and footer are identical.

Fonts, colors, padding and sizes are consistent.

Navigation between all pages works.

Ticket form validation works.

Tickets persist after browser refresh.

Category, priority and engineer assignment work.

Ticket status updates work.

Dashboard displays accurate counts.

Browser Back navigation refreshes data.

No horizontal page overflow.

No JavaScript console errors.

User input is rendered safely using textContent.

All three feature branches are merged.

Reset checklist

## **18. Execution and Final Rules**

Run the application using VS Code Live Server from `index.html`.

- Only HTML, CSS, Bootstrap and Vanilla JavaScript.
- Exactly three HTML, three CSS and three JS files.
- No backend or database.
- No unnecessary dependencies.
- No independent design systems.
- No modification of shared contracts without communication.
- Use fictional employee information only.
- Prioritize functionality over animations and decorative elements.

### **Final Expected Workflow**

Create Ticket

Validate and Classify

Store in localStorage

Display in Manage Tickets

Update Resolution Status

Refresh Dashboard Statistics

**Implementation note:** To satisfy the nine-source-file restriction, `dashboard.css` and `dashboard.js` also contain shared styles and functions. No additional common files are required. This is a proposed development specification, not an already implemented or tested application.