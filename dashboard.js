/* =========================================================
   ResolveIQ — dashboard.js (owned by Developer 1)
   This file is the SHARED CONTRACT for all three pages:
     1. Shared localStorage storage functions
     2. Shared navbar + footer injection
     3. Dashboard-only render logic (gated by data-page)
   Developers 2 and 3: call these functions, do not redefine
   them, do not change property names or the storage key.
   ========================================================= */

const STORAGE_KEY = "resolveiq_tickets";

/* ---------------------------------------------------------
   1. SHARED STORAGE FUNCTIONS
   --------------------------------------------------------- */

function getTickets() {
    try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        console.error("getTickets failed:", err);
        return [];
    }
}

function saveTickets(tickets) {
    if (!Array.isArray(tickets)) return false;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
        return true;
    } catch (err) {
        console.error("saveTickets failed:", err);
        return false;
    }
}

function addTicket(ticket) {
    if (!ticket || typeof ticket !== "object") return false;
    try {
        const tickets = getTickets();
        tickets.push(ticket);
        return saveTickets(tickets);
    } catch (err) {
        console.error("addTicket failed:", err);
        return false;
    }
}

function updateTicketStatus(id, status) {
    try {
        const tickets = getTickets();
        const ticket = tickets.find(t => t && t.id === id);

        const transitions = {
            OPEN: "IN_PROGRESS",
            IN_PROGRESS: "RESOLVED"
        };

        if (!ticket || transitions[ticket.status] !== status) {
            return false;
        }

        ticket.status = status;
        return saveTickets(tickets);
    } catch (err) {
        console.error("updateTicketStatus failed:", err);
        return false;
    }
}

/* Fallback UUID generator — crypto.randomUUID() requires a
   secure context (localhost/HTTPS). If the page is opened via
   file:// this prevents ticket creation from silently breaking. */
function generateTicketId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
        return "TKT-" + window.crypto.randomUUID();
    }
    const rnd = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
    return "TKT-" + rnd;
}

/* Overdue is NOT a stored status in the spec's transition map —
   it is derived: unresolved AND past its deadline. Computed here
   so every page defines "overdue" identically. */
function isOverdue(ticket) {
    if (!ticket || ticket.status === "RESOLVED" || !ticket.dueAt) return false;
    const due = new Date(ticket.dueAt).getTime();
    return !Number.isNaN(due) && due < Date.now();
}

/* ---------------------------------------------------------
   2. SHARED NAVBAR + FOOTER
   --------------------------------------------------------- */

function renderNavbar() {
    const mount = document.getElementById("app-navbar");
    if (!mount) return;

    const page = document.body.dataset.page;

    const isActive = (name) => (page === name ? "active" : "");
    const ariaCurrent = (name) => (page === name ? ' aria-current="page"' : "");

    mount.innerHTML = `
        <nav class="app-navbar navbar navbar-expand-md navbar-dark">
            <div class="app-container d-flex flex-wrap align-items-center justify-content-between w-100 py-0">
                <a class="navbar-brand" href="index.html">ResolveIQ</a>

                <button class="navbar-toggler" type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navMenu"
                        aria-controls="navMenu"
                        aria-expanded="false"
                        aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse flex-grow-0" id="navMenu">
                    <ul class="navbar-nav gap-2">
                        <li class="nav-item">
                            <a class="nav-link ${isActive("dashboard")}" href="index.html"${ariaCurrent("dashboard")}>Dashboard</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${isActive("create")}" href="create.html"${ariaCurrent("create")}>Create Ticket</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${isActive("tickets")}" href="tickets.html"${ariaCurrent("tickets")}>Manage Tickets</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    `;
}

function renderFooter() {
    const mount = document.getElementById("app-footer");
    if (!mount) return;

    mount.innerHTML = `
        <footer class="app-footer">
            ResolveIQ | Enterprise IT Incident Management
        </footer>
    `;
}

/* ---------------------------------------------------------
   3. DASHBOARD-ONLY RENDER LOGIC
   --------------------------------------------------------- */

const ALLOWED_PRIORITIES = new Set(["low", "medium", "high", "critical"]);
const ALLOWED_STATUSES = new Set(["open", "in_progress", "resolved", "overdue"]);

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function createBadgeElement(baseClass, modifier, allowedSet, label) {
    const span = document.createElement("span");
    const safeMod = allowedSet.has(modifier) ? modifier : "";
    span.className = safeMod ? `${baseClass} ${baseClass}-${safeMod}` : baseClass;
    span.textContent = label;
    return span;
}

function priorityBadge(priority) {
    const raw = String(priority || "UNKNOWN");
    const p = raw.toLowerCase();
    const mod = ALLOWED_PRIORITIES.has(p) ? ` badge-priority-${p}` : "";
    return `<span class="badge-priority${mod}">${escapeHtml(raw)}</span>`;
}

function statusBadge(status) {
    const raw = String(status || "UNKNOWN");
    const s = raw.toLowerCase();
    const label = raw === "IN_PROGRESS" ? "IN PROGRESS" : raw;
    const mod = ALLOWED_STATUSES.has(s) ? ` badge-status-${s}` : "";
    return `<span class="badge-status${mod}">${escapeHtml(label)}</span>`;
}

function renderDashboard() {
    const tickets = getTickets();

    const counts = {
        total: tickets.length,
        open: 0,
        inProgress: 0,
        resolved: 0,
        critical: 0,
        overdue: 0
    };

    tickets.forEach(t => {
        if (!t || typeof t !== "object") return;
        if (t.status === "OPEN") counts.open++;
        if (t.status === "IN_PROGRESS") counts.inProgress++;
        if (t.status === "RESOLVED") counts.resolved++;
        if (t.priority === "CRITICAL") counts.critical++;
        if (isOverdue(t)) counts.overdue++;
    });

    document.getElementById("totalTickets").textContent = counts.total;
    document.getElementById("openTickets").textContent = counts.open;
    document.getElementById("inProgressTickets").textContent = counts.inProgress;
    document.getElementById("resolvedTickets").textContent = counts.resolved;
    document.getElementById("criticalTickets").textContent = counts.critical;
    document.getElementById("overdueTickets").textContent = counts.overdue;

    renderRecentTickets(tickets);
}

function renderRecentTickets(tickets) {
    const body = document.getElementById("recentTicketsBody");
    const tableWrap = document.getElementById("recentTicketsTableWrap");
    const emptyMsg = document.getElementById("noTicketsMsg");
    if (!body) return;

    body.innerHTML = "";

    const recent = tickets
        .filter(t => t && typeof t === "object")
        .sort((a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0))
        .slice(0, 8);

    if (recent.length === 0) {
        if (tableWrap) tableWrap.classList.add("d-none");
        if (emptyMsg) emptyMsg.classList.remove("d-none");
        return;
    }
    if (tableWrap) tableWrap.classList.remove("d-none");
    if (emptyMsg) emptyMsg.classList.add("d-none");

    recent.forEach(t => {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = t.id || "—";

        const empCell = document.createElement("td");
        empCell.textContent = t.employeeName || "—";

        const titleCell = document.createElement("td");
        titleCell.textContent = t.title || "—";

        const priorityText = String(t.priority || "UNKNOWN");
        const priorityCell = document.createElement("td");
        priorityCell.appendChild(
            createBadgeElement("badge-priority", priorityText.toLowerCase(), ALLOWED_PRIORITIES, priorityText)
        );

        const rawStatus = String(t.status || "UNKNOWN");
        const statusLabel = rawStatus === "IN_PROGRESS" ? "IN PROGRESS" : rawStatus;
        const statusCell = document.createElement("td");
        statusCell.appendChild(
            createBadgeElement("badge-status", rawStatus.toLowerCase(), ALLOWED_STATUSES, statusLabel)
        );

        row.append(idCell, empCell, titleCell, priorityCell, statusCell);
        body.appendChild(row);
    });
}

/* ---------------------------------------------------------
   BOOTSTRAP — runs on every page
   --------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    renderNavbar();
    renderFooter();

    if (document.body.dataset.page === "dashboard") {
        renderDashboard();
    }
});

if (document.body.dataset.page === "dashboard") {
    window.addEventListener("pageshow", (event) => {
        if (event.persisted) renderDashboard();
    });
    window.addEventListener("storage", (event) => {
        if (event.key === null || event.key === STORAGE_KEY) {
            renderDashboard();
        }
    });
}
