// ResolveIQ - Ticket Creation
// Developer 2 - Ticket Creation

// ============================================
// CLASSIFICATION RULES
// ============================================

const categoryKeywords = {
    NETWORK: ["vpn", "wifi", "internet", "network", "connection", "router"],
    HARDWARE: ["laptop", "battery", "keyboard", "mouse", "monitor", "hardware", "printer"],
    SOFTWARE: ["application", "crash", "software", "program", "app", "install"],
    ACCESS: ["password", "login", "access", "account", "authentication", "credential"],
    SECURITY: ["malware", "phishing", "virus", "security", "hack", "breach"]
};

function classifyTicket(title, description) {
    const text = (title + " " + description).toLowerCase();
    const categoryCounts = {};

    // Count keyword matches for each category
    Object.entries(categoryKeywords).forEach(([category, keywords]) => {
        categoryCounts[category] = keywords.filter(keyword => 
            text.includes(keyword)
        ).length;
    });

    // Find category with most matches
    let maxCount = 0;
    let bestCategory = "OTHER";

    Object.entries(categoryCounts).forEach(([category, count]) => {
        if (count > maxCount || (count === maxCount && category === "SECURITY")) {
            maxCount = count;
            bestCategory = category;
        }
    });

    return maxCount > 0 ? bestCategory : "OTHER";
}

// ============================================
// PRIORITY AND SLA CALCULATION
// ============================================

function calculatePriorityAndSLA(category, urgency) {
    let priority;
    let slaHours;

    if (category === "SECURITY" && urgency === "HIGH") {
        priority = "CRITICAL";
        slaHours = 4;
    } else if (urgency === "HIGH") {
        priority = "HIGH";
        slaHours = 8;
    } else if (urgency === "MEDIUM") {
        priority = "MEDIUM";
        slaHours = 24;
    } else {
        priority = "LOW";
        slaHours = 72;
    }

    return { priority, slaHours };
}

// ============================================
// ENGINEER ASSIGNMENT
// ============================================

const engineerSpecializations = {
    "Engineer A": ["NETWORK", "SECURITY"],
    "Engineer B": ["NETWORK", "SOFTWARE", "ACCESS"],
    "Engineer C": ["SOFTWARE", "HARDWARE", "OTHER"]
};

function assignEngineer(category) {
    const tickets = getTickets();
    
    // Find eligible engineers for this category
    const eligibleEngineers = Object.entries(engineerSpecializations)
        .filter(([engineer, specializations]) => 
            specializations.includes(category)
        )
        .map(([engineer]) => engineer);

    if (eligibleEngineers.length === 0) {
        return "Engineer C"; // Default fallback
    }

    // Count unresolved tickets for each eligible engineer
    const engineerWorkload = {};
    eligibleEngineers.forEach(engineer => {
        engineerWorkload[engineer] = tickets.filter(t => 
            t.assignedTo === engineer && t.status !== "RESOLVED"
        ).length;
    });

    // Return engineer with least workload
    return eligibleEngineers.reduce((best, current) => 
        engineerWorkload[current] < engineerWorkload[best] ? current : best
    );
}

// ============================================
// FORM VALIDATION
// ============================================

function validateForm() {
    const form = document.getElementById("ticketForm");
    const employeeName = document.getElementById("employeeName");
    const ticketTitle = document.getElementById("ticketTitle");
    const ticketDescription = document.getElementById("ticketDescription");

    let isValid = true;

    // Clear previous validation states
    [employeeName, ticketTitle, ticketDescription].forEach(field => {
        field.classList.remove("is-invalid");
    });

    // Validate employee name (2-60 characters)
    if (employeeName.value.trim().length < 2 || employeeName.value.trim().length > 60) {
        employeeName.classList.add("is-invalid");
        isValid = false;
    }

    // Validate ticket title (5-100 characters)
    if (ticketTitle.value.trim().length < 5 || ticketTitle.value.trim().length > 100) {
        ticketTitle.classList.add("is-invalid");
        isValid = false;
    }

    // Validate description (10-500 characters)
    if (ticketDescription.value.trim().length < 10 || ticketDescription.value.trim().length > 500) {
        ticketDescription.classList.add("is-invalid");
        isValid = false;
    }

    return isValid;
}

// ============================================
// FORM SUBMISSION
// ============================================

function handleFormSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    // Get form values
    const employeeName = document.getElementById("employeeName").value.trim();
    const title = document.getElementById("ticketTitle").value.trim();
    const description = document.getElementById("ticketDescription").value.trim();
    const urgency = document.getElementById("urgency").value;

    // Classify ticket
    const category = classifyTicket(title, description);

    // Calculate priority and SLA
    const { priority, slaHours } = calculatePriorityAndSLA(category, urgency);

    // Assign engineer
    const assignedTo = assignEngineer(category);

    // Calculate timestamps
    const createdAt = new Date();
    const dueAt = new Date(createdAt.getTime() + slaHours * 60 * 60 * 1000);

    // Generate unique ID (with fallback from dashboard.js if outside localhost/HTTPS)
    const id = typeof generateTicketId === "function"
        ? generateTicketId()
        : "TKT-" + crypto.randomUUID();

    // Create ticket object
    const ticket = {
        id,
        employeeName,
        title,
        description,
        urgency,
        category,
        priority,
        assignedTo,
        status: "OPEN",
        createdAt: createdAt.toISOString(),
        dueAt: dueAt.toISOString()
    };

    // Save ticket
    if (!addTicket(ticket)) {
        alert("Unable to save ticket to browser storage. Please check storage permissions and try again.");
        return;
    }

    // Redirect to tickets page
    window.location.href = "tickets.html?created=1";
}

// ============================================
// CANCEL BUTTON
// ============================================

function handleCancel() {
    window.location.href = "index.html";
}

// ============================================
// REAL-TIME VALIDATION FEEDBACK
// ============================================

function setupRealTimeValidation() {
    const employeeName = document.getElementById("employeeName");
    const ticketTitle = document.getElementById("ticketTitle");
    const ticketDescription = document.getElementById("ticketDescription");

    employeeName.addEventListener("input", function() {
        const length = this.value.trim().length;
        if (length >= 2 && length <= 60) {
            this.classList.remove("is-invalid");
            this.classList.add("is-valid");
        } else if (length > 0) {
            this.classList.add("is-invalid");
            this.classList.remove("is-valid");
        } else {
            this.classList.remove("is-invalid", "is-valid");
        }
    });

    ticketTitle.addEventListener("input", function() {
        const length = this.value.trim().length;
        if (length >= 5 && length <= 100) {
            this.classList.remove("is-invalid");
            this.classList.add("is-valid");
        } else if (length > 0) {
            this.classList.add("is-invalid");
            this.classList.remove("is-valid");
        } else {
            this.classList.remove("is-invalid", "is-valid");
        }
    });

    ticketDescription.addEventListener("input", function() {
        const length = this.value.trim().length;
        if (length >= 10 && length <= 500) {
            this.classList.remove("is-invalid");
            this.classList.add("is-valid");
        } else if (length > 0) {
            this.classList.add("is-invalid");
            this.classList.remove("is-valid");
        } else {
            this.classList.remove("is-invalid", "is-valid");
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", function() {
    if (document.body.dataset.page !== "create") {
        return;
    }

    const form = document.getElementById("ticketForm");
    if (form) {
        form.addEventListener("submit", handleFormSubmit);
        setupRealTimeValidation();
    }

    const cancelBtn = document.getElementById("cancelBtn");
    if (cancelBtn) {
        cancelBtn.addEventListener("click", handleCancel);
    }
});
