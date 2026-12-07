// ResolveIQ - Dashboard & Shared Functions
// Developer 1 - Dashboard & Shared UI

// ============================================
// SHARED STORAGE FUNCTIONS
// ============================================

function getTickets() {
    try {
        return JSON.parse(localStorage.getItem("resolveiq_tickets") || "[]");
    } catch (error) {
        console.error("Error reading tickets from localStorage:", error);
        return [];
    }
}

function saveTickets(tickets) {
    try {
        localStorage.setItem("resolveiq_tickets", JSON.stringify(tickets));
    } catch (error) {
        console.error("Error saving tickets to localStorage:", error);
    }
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

    if (!ticket || transitions[ticket.status] !== status) {
        return false;
    }

    ticket.status = status;
    saveTickets(tickets);
    return true;
}

// ============================================
// NAVBAR AND FOOTER RENDERING
// ============================================

function renderNavbar() {
    const currentPage = document.body.dataset.page || "";
    const navbarHTML = `
        <nav class="navbar navbar-expand-lg navbar-dark app-navbar">
            <div class="container-fluid" style="max-width: 1320px; margin: auto; padding: 0 24px;">
                <a class="navbar-brand" href="index.html">ResolveIQ</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" 
                        data-bs-target="#navbarNav" aria-controls="navbarNav" 
                        aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'dashboard' ? 'active' : ''}" 
                               href="index.html">Dashboard</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'create' ? 'active' : ''}" 
                               href="create.html">Create Ticket</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link ${currentPage === 'tickets' ? 'active' : ''}" 
                               href="tickets.html">Manage Tickets</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    `;
    
    const navbarElement = document.getElementById("app-navbar");
    if (navbarElement) {
        navbarElement.innerHTML = navbarHTML;
    }
}

function renderFooter() {
    const footerHTML = `
        <footer class="app-footer">
            <p>ResolveIQ | Enterprise IT Incident Management</p>
        </footer>
    `;
    
    const footerElement = document.getElementById("app-footer");
    if (footerElement) {
        footerElement.innerHTML = footerHTML;
    }
}

// ============================================
// DASHBOARD STATISTICS
// ============================================

function calculateStatistics() {
    const tickets = getTickets();
    const now = new Date();

    const stats = {
        total: tickets.length,
        open: 0,
        inProgress: 0,
        resolved: 0,
        critical: 0,
        overdue: 0
    };

    tickets.forEach(ticket => {
        // Count by status
        if (ticket.status === "OPEN") stats.open++;
        else if (ticket.status === "IN_PROGRESS") stats.inProgress++;
        else if (ticket.status === "RESOLVED") stats.resolved++;

        // Count critical priority
        if (ticket.priority === "CRITICAL") stats.critical++;

        // Count overdue (past deadline and not resolved)
        if (ticket.status !== "RESOLVED" && new Date(ticket.dueAt) < now) {
            stats.overdue++;
        }
    });

    return stats;
}

function renderDashboard() {
    if (document.body.dataset.page !== "dashboard") {
        return;
    }

    const stats = calculateStatistics();

    // Update DOM elements
    const elements = {
        totalTickets: stats.total,
        openTickets: stats.open,
        inProgressTickets: stats.inProgress,
        resolvedTickets: stats.resolved,
        criticalTickets: stats.critical,
        overdueTickets: stats.overdue
    };

    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", function() {
    // Render navbar and footer on all pages
    renderNavbar();
    renderFooter();

    // Render dashboard statistics if on dashboard page
    if (document.body.dataset.page === "dashboard") {
        renderDashboard();
    }
});

// Listen for page show events (handles browser back/forward)
window.addEventListener("pageshow", function() {
    if (document.body.dataset.page === "dashboard") {
        renderDashboard();
    }
});

// Listen for storage events (cross-tab synchronization)
window.addEventListener("storage", function() {
    if (document.body.dataset.page === "dashboard") {
        renderDashboard();
    }
});
