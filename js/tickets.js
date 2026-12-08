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
    const storageKey = typeof STORAGE_KEY !== 'undefined' ? STORAGE_KEY : 'resolveiq_tickets';
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) renderTickets();
    });
    window.addEventListener('storage', (event) => {
        if (event.key === null || event.key === storageKey) {
            renderTickets();
        }
    });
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
            return (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0);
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
        if (!ticket || typeof ticket !== 'object') return false;

        // Search filter
        if (currentFilters.search) {
            const searchLower = currentFilters.search;
            const matchesSearch =
                String(ticket.id || '').toLowerCase().includes(searchLower) ||
                String(ticket.employeeName || '').toLowerCase().includes(searchLower) ||
                String(ticket.title || '').toLowerCase().includes(searchLower) ||
                String(ticket.category || '').toLowerCase().includes(searchLower) ||
                String(ticket.assignedTo || '').toLowerCase().includes(searchLower);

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

function createTruncatedCell(value) {
    const td = document.createElement('td');
    const span = document.createElement('span');
    const text = String(value || '—');
    span.className = 'text-truncate-custom';
    span.title = text;
    span.textContent = text;
    td.appendChild(span);
    return td;
}

/**
 * Create a table row for a ticket safely using textContent
 */
function createTicketRow(ticket) {
    const row = document.createElement('tr');
    const overdue = isTicketOverdue(ticket);

    // ID cell
    const idCell = document.createElement('td');
    const idLink = document.createElement('a');
    idLink.href = '#';
    idLink.className = 'ticket-id';
    idLink.dataset.ticketId = String(ticket.id || '');
    idLink.textContent = String(ticket.id || '—');
    idLink.addEventListener('click', (e) => {
        e.preventDefault();
        showTicketDetails(ticket);
    });
    idCell.appendChild(idLink);

    // Employee & Title cells
    const empCell = createTruncatedCell(ticket.employeeName);
    const titleCell = createTruncatedCell(ticket.title);

    // Category cell
    const categoryCell = document.createElement('td');
    const categorySpan = document.createElement('span');
    categorySpan.className = 'badge-category';
    categorySpan.textContent = String(ticket.category || 'OTHER');
    categoryCell.appendChild(categorySpan);

    // Priority cell
    const priorityCell = document.createElement('td');
    priorityCell.appendChild(createPriorityBadgeEl(ticket.priority));

    // Engineer cell
    const engineerCell = createTruncatedCell(ticket.assignedTo);

    // Status cell
    const statusCell = document.createElement('td');
    statusCell.appendChild(createStatusBadgeEl(ticket.status, overdue));

    // Deadline cell
    const deadlineCell = document.createElement('td');
    deadlineCell.appendChild(createDeadlineEl(ticket.dueAt, overdue));

    // Actions cell
    const actionsCell = document.createElement('td');
    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'action-buttons';

    const viewBtn = document.createElement('button');
    viewBtn.type = 'button';
    viewBtn.className = 'btn btn-action btn-view';
    viewBtn.textContent = 'View';
    viewBtn.addEventListener('click', () => showTicketDetails(ticket));
    actionsWrap.appendChild(viewBtn);

    if (ticket.status === 'OPEN') {
        const progressBtn = document.createElement('button');
        progressBtn.type = 'button';
        progressBtn.className = 'btn btn-action btn-progress';
        progressBtn.textContent = 'Start';
        progressBtn.addEventListener('click', () => updateTicketStatusHandler(ticket.id, 'IN_PROGRESS'));
        actionsWrap.appendChild(progressBtn);
    } else if (ticket.status === 'IN_PROGRESS') {
        const resolveBtn = document.createElement('button');
        resolveBtn.type = 'button';
        resolveBtn.className = 'btn btn-action btn-resolve';
        resolveBtn.textContent = 'Resolve';
        resolveBtn.addEventListener('click', () => updateTicketStatusHandler(ticket.id, 'RESOLVED'));
        actionsWrap.appendChild(resolveBtn);
    }

    actionsCell.appendChild(actionsWrap);
    row.append(
        idCell, empCell, titleCell, categoryCell,
        priorityCell, engineerCell, statusCell, deadlineCell, actionsCell
    );

    return row;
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

const TICKET_PRIORITIES = new Set(['low', 'medium', 'high', 'critical']);
const TICKET_STATUS_CLASSES = new Set(['open', 'in-progress', 'resolved', 'overdue']);

function createPriorityBadgeEl(priority) {
    const raw = String(priority || 'UNKNOWN');
    const priorityClass = raw.toLowerCase();
    const priorityText = raw.charAt(0) + raw.slice(1).toLowerCase();
    const span = document.createElement('span');
    span.className = TICKET_PRIORITIES.has(priorityClass)
        ? `badge-priority ${priorityClass}`
        : 'badge-priority';
    span.textContent = priorityText;
    return span;
}

function createStatusBadgeEl(status, overdue) {
    const span = document.createElement('span');
    if (overdue && status !== 'RESOLVED') {
        span.className = 'badge-status overdue';
        span.textContent = 'Overdue';
        return span;
    }

    const raw = String(status || 'UNKNOWN');
    const statusClass = raw.toLowerCase().replace('_', '-');
    span.className = TICKET_STATUS_CLASSES.has(statusClass)
        ? `badge-status ${statusClass}`
        : 'badge-status';
    span.textContent = formatStatusText(raw);
    return span;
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
    if (!ticket || ticket.status === 'RESOLVED' || !ticket.dueAt) {
        return false;
    }
    const due = new Date(ticket.dueAt).getTime();
    return !Number.isNaN(due) && Date.now() > due;
}

function createDeadlineEl(dueAt, overdue) {
    const wrap = document.createElement('div');
    wrap.className = overdue ? 'deadline-cell deadline-overdue' : 'deadline-cell';

    const date = new Date(dueAt);
    if (Number.isNaN(date.getTime())) {
        wrap.textContent = '—';
        return wrap;
    }

    const dateSpan = document.createElement('span');
    dateSpan.className = 'deadline-date';
    dateSpan.textContent = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    const timeSpan = document.createElement('span');
    timeSpan.className = 'deadline-time';
    timeSpan.textContent = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });

    wrap.append(dateSpan, timeSpan);
    return wrap;
}

function createDetailRow(labelText, content, valueClass) {
    const row = document.createElement('div');
    row.className = 'detail-row';

    const label = document.createElement('span');
    label.className = 'detail-label';
    label.textContent = labelText;

    const value = document.createElement('span');
    value.className = valueClass ? `detail-value ${valueClass}` : 'detail-value';
    if (content instanceof Node) {
        value.appendChild(content);
    } else {
        value.textContent = String(content ?? '—');
    }

    row.append(label, value);
    return row;
}

function formatDateTime(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '—';
    return date.toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
    });
}

/**
 * Show ticket details in modal safely using textContent
 */
function showTicketDetails(ticket) {
    const modalBody = document.getElementById('ticketDetailsBody');
    if (!modalBody) return;

    const overdue = isTicketOverdue(ticket);
    const categoryBadge = document.createElement('span');
    categoryBadge.className = 'badge-category';
    categoryBadge.textContent = String(ticket.category || 'OTHER');

    modalBody.innerHTML = '';
    modalBody.append(
        createDetailRow('Ticket ID:', ticket.id),
        createDetailRow('Employee Name:', ticket.employeeName),
        createDetailRow('Incident Title:', ticket.title),
        createDetailRow('Description:', ticket.description, 'detail-description'),
        createDetailRow('Category:', categoryBadge),
        createDetailRow('Urgency:', ticket.urgency),
        createDetailRow('Priority:', createPriorityBadgeEl(ticket.priority)),
        createDetailRow('Assigned Engineer:', ticket.assignedTo),
        createDetailRow('Status:', createStatusBadgeEl(ticket.status, overdue)),
        createDetailRow('Created At:', formatDateTime(ticket.createdAt)),
        createDetailRow('Due At:', formatDateTime(ticket.dueAt), overdue ? 'deadline-overdue' : '')
    );

    const modal = new bootstrap.Modal(document.getElementById('ticketDetailsModal'));
    modal.show();
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTicketsPage);
} else {
    initTicketsPage();
}
