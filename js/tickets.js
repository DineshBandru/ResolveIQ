/**
 * ResolveIQ - Ticket Management Page
 * Developer 3 - Ticket Management & Integration
 */

// Global state for filtering
let currentFilters = {
    search: '',
    status: '',
    priority: ''
};

/**
 * Initialize the tickets page
 */
function initTicketsPage() {
    if (document.body.dataset.page !== 'tickets') {
        return;
    }

    // Check for success message from ticket creation
    checkForSuccessMessage();

    // Setup event listeners
    setupEventListeners();

    // Initial render
    renderTickets();

    // Setup page refresh listeners
    window.addEventListener('pageshow', renderTickets);
    window.addEventListener('storage', renderTickets);
}

/**
 * Check if redirected from create page with success
 */
function checkForSuccessMessage() {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('created') === '1') {
        const alert = document.getElementById('successAlert');
        if (alert) {
            alert.style.display = 'block';
            alert.classList.add('show');
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                alert.classList.remove('show');
                setTimeout(() => {
                    alert.style.display = 'none';
                }, 150);
            }, 5000);
            
            // Clean URL
            window.history.replaceState({}, document.title, 'tickets.html');
        }
    }
}

/**
 * Setup event listeners for filters and search
 */
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const filterStatus = document.getElementById('filterStatus');
    const filterPriority = document.getElementById('filterPriority');
    const clearFilters = document.getElementById('clearFilters');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentFilters.search = e.target.value.toLowerCase().trim();
            renderTickets();
        });
    }

    if (filterStatus) {
        filterStatus.addEventListener('change', (e) => {
            currentFilters.status = e.target.value;
            renderTickets();
        });
    }

    if (filterPriority) {
        filterPriority.addEventListener('change', (e) => {
            currentFilters.priority = e.target.value;
            renderTickets();
        });
    }

    if (clearFilters) {
        clearFilters.addEventListener('click', () => {
            currentFilters = { search: '', status: '', priority: '' };
            if (searchInput) searchInput.value = '';
            if (filterStatus) filterStatus.value = '';
            if (filterPriority) filterPriority.value = '';
            renderTickets();
        });
    }
}

/**
 * Render all tickets in the table
 */
function renderTickets() {
    try {
        const tickets = getTickets();
        const tableBody = document.getElementById('ticketTableBody');
        const emptyState = document.getElementById('emptyState');
        const tableContainer = document.getElementById('tableContainer');

        if (!tableBody || !emptyState || !tableContainer) {
            return;
        }

        // Clear existing rows
        tableBody.innerHTML = '';

        // Filter tickets
        const filteredTickets = filterTickets(tickets);

        // Show empty state or table
        if (filteredTickets.length === 0) {
            emptyState.style.display = 'block';
            tableContainer.style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        tableContainer.style.display = 'block';

        // Sort tickets by creation date (newest first)
        filteredTickets.sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
        });

        // Render each ticket
        filteredTickets.forEach(ticket => {
            const row = createTicketRow(ticket);
            tableBody.appendChild(row);
        });

    } catch (error) {
        console.error('Error rendering tickets:', error);
    }
}

/**
 * Filter tickets based on current filters
 */
function filterTickets(tickets) {
    return tickets.filter(ticket => {
        // Search filter
        if (currentFilters.search) {
            const searchLower = currentFilters.search;
            const matchesSearch = 
                ticket.id.toLowerCase().includes(searchLower) ||
                ticket.employeeName.toLowerCase().includes(searchLower) ||
                ticket.title.toLowerCase().includes(searchLower) ||
                ticket.category.toLowerCase().includes(searchLower) ||
                ticket.assignedTo.toLowerCase().includes(searchLower);
            
            if (!matchesSearch) return false;
        }

        // Status filter
        if (currentFilters.status && ticket.status !== currentFilters.status) {
            return false;
        }

        // Priority filter
        if (currentFilters.priority && ticket.priority !== currentFilters.priority) {
            return false;
        }

        return true;
    });
}

/**
 * Create a table row for a ticket
 */
function createTicketRow(ticket) {
    const row = document.createElement('tr');
    
    const isOverdue = isTicketOverdue(ticket);
    
    row.innerHTML = `
        <td>
            <a href="#" class="ticket-id" data-ticket-id="${ticket.id}">${ticket.id}</a>
        </td>
        <td>
            <span class="text-truncate-custom" title="${ticket.employeeName}">${ticket.employeeName}</span>
        </td>
        <td>
            <span class="text-truncate-custom" title="${ticket.title}">${ticket.title}</span>
        </td>
        <td>
            <span class="badge-category">${ticket.category}</span>
        </td>
        <td>
            ${getPriorityBadge(ticket.priority)}
        </td>
        <td>
            <span class="text-truncate-custom" title="${ticket.assignedTo}">${ticket.assignedTo}</span>
        </td>
        <td>
            ${getStatusBadge(ticket.status, isOverdue)}
        </td>
        <td>
            ${formatDeadline(ticket.dueAt, isOverdue)}
        </td>
        <td>
            <div class="action-buttons">
                ${getActionButtons(ticket, isOverdue)}
            </div>
        </td>
    `;

    // Add event listener for ticket ID link
    const ticketIdLink = row.querySelector('.ticket-id');
    if (ticketIdLink) {
        ticketIdLink.addEventListener('click', (e) => {
            e.preventDefault();
            showTicketDetails(ticket);
        });
    }

    // Add event listeners for action buttons
    setupActionButtons(row, ticket);

    return row;
}

/**
 * Setup action button event listeners
 */
function setupActionButtons(row, ticket) {
    const viewBtn = row.querySelector('.btn-view');
    const progressBtn = row.querySelector('.btn-progress');
    const resolveBtn = row.querySelector('.btn-resolve');

    if (viewBtn) {
        viewBtn.addEventListener('click', () => {
            showTicketDetails(ticket);
        });
    }

    if (progressBtn) {
        progressBtn.addEventListener('click', () => {
            updateTicketStatusHandler(ticket.id, 'IN_PROGRESS');
        });
    }

    if (resolveBtn) {
        resolveBtn.addEventListener('click', () => {
            updateTicketStatusHandler(ticket.id, 'RESOLVED');
        });
    }
}

/**
 * Handle ticket status update
 */
function updateTicketStatusHandler(ticketId, newStatus) {
    try {
        const success = updateTicketStatus(ticketId, newStatus);
        
        if (success) {
            // Re-render the tickets table
            renderTickets();
            
            // Show brief success feedback
            showToast(`Ticket status updated to ${formatStatusText(newStatus)}`);
        } else {
            alert('Unable to update ticket status. Invalid status transition.');
        }
    } catch (error) {
        console.error('Error updating ticket status:', error);
        alert('An error occurred while updating the ticket status.');
    }
}

/**
 * Show toast notification
 */
function showToast(message) {
    // Create a simple toast notification
    const toast = document.createElement('div');
    toast.className = 'alert alert-success';
    toast.style.cssText = 'position: fixed; top: 80px; right: 20px; z-index: 9999; min-width: 300px;';
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

/**
 * Get priority badge HTML
 */
function getPriorityBadge(priority) {
    const priorityClass = priority.toLowerCase();
    const priorityText = priority.charAt(0) + priority.slice(1).toLowerCase();
    return `<span class="badge-priority ${priorityClass}">${priorityText}</span>`;
}

/**
 * Get status badge HTML
 */
function getStatusBadge(status, isOverdue) {
    if (isOverdue && status !== 'RESOLVED') {
        return '<span class="badge-status overdue">Overdue</span>';
    }
    
    const statusClass = status.toLowerCase().replace('_', '-');
    const statusText = formatStatusText(status);
    return `<span class="badge-status ${statusClass}">${statusText}</span>`;
}

/**
 * Format status text for display
 */
function formatStatusText(status) {
    switch (status) {
        case 'OPEN':
            return 'Open';
        case 'IN_PROGRESS':
            return 'In Progress';
        case 'RESOLVED':
            return 'Resolved';
        default:
            return status;
    }
}

/**
 * Check if ticket is overdue
 */
function isTicketOverdue(ticket) {
    if (ticket.status === 'RESOLVED') {
        return false;
    }
    return new Date() > new Date(ticket.dueAt);
}

/**
 * Format deadline for display
 */
function formatDeadline(dueAt, isOverdue) {
    const date = new Date(dueAt);
    const dateStr = date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
    });
    const timeStr = date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    const className = isOverdue ? 'deadline-overdue' : '';
    
    return `
        <div class="deadline-cell ${className}">
            <span class="deadline-date">${dateStr}</span>
            <span class="deadline-time">${timeStr}</span>
        </div>
    `;
}

/**
 * Get action buttons based on ticket status
 */
function getActionButtons(ticket, isOverdue) {
    let buttons = '<button class="btn btn-action btn-view">View</button>';
    
    if (ticket.status === 'OPEN') {
        buttons += '<button class="btn btn-action btn-progress">Start</button>';
    } else if (ticket.status === 'IN_PROGRESS') {
        buttons += '<button class="btn btn-action btn-resolve">Resolve</button>';
    }
    
    return buttons;
}

/**
 * Show ticket details in modal
 */
function showTicketDetails(ticket) {
    const modalBody = document.getElementById('ticketDetailsBody');
    if (!modalBody) return;

    const isOverdue = isTicketOverdue(ticket);
    const createdDate = new Date(ticket.createdAt);
    const dueDate = new Date(ticket.dueAt);

    modalBody.innerHTML = `
        <div class="detail-row">
            <span class="detail-label">Ticket ID:</span>
            <span class="detail-value">${ticket.id}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Employee Name:</span>
            <span class="detail-value">${ticket.employeeName}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Incident Title:</span>
            <span class="detail-value">${ticket.title}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Description:</span>
            <span class="detail-value detail-description">${ticket.description}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Category:</span>
            <span class="detail-value"><span class="badge-category">${ticket.category}</span></span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Urgency:</span>
            <span class="detail-value">${ticket.urgency}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Priority:</span>
            <span class="detail-value">${getPriorityBadge(ticket.priority)}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Assigned Engineer:</span>
            <span class="detail-value">${ticket.assignedTo}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Status:</span>
            <span class="detail-value">${getStatusBadge(ticket.status, isOverdue)}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Created At:</span>
            <span class="detail-value">${createdDate.toLocaleString('en-US', { 
                dateStyle: 'medium', 
                timeStyle: 'short' 
            })}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Due At:</span>
            <span class="detail-value ${isOverdue ? 'deadline-overdue' : ''}">${dueDate.toLocaleString('en-US', { 
                dateStyle: 'medium', 
                timeStyle: 'short' 
            })}</span>
        </div>
    `;

    // Show modal using Bootstrap
    const modal = new bootstrap.Modal(document.getElementById('ticketDetailsModal'));
    modal.show();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTicketsPage);
} else {
    initTicketsPage();
}
