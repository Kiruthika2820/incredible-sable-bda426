// ==========================
// LocalStorage Keys
// ==========================
const USERS_KEY = "gp_users";        // Approved students
const ADMINS_KEY = "gp_admins";      // Admin users
const COMPLAINTS_KEY = "gp_complaints"; 

// ==========================
// Initialize Sample Data
// ==========================
if (!localStorage.getItem(ADMINS_KEY)) {
    const admins = [{ username: "admin", password: "admin123" }];
    localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));
}

if (!localStorage.getItem(USERS_KEY)) {
    const students = [
        { email: "keerthyk2820@gmail.com", password: "KiRuTHikA..061@", id: 1 },
        { email: "oviyanatarajan001@gmail.com", password: "KiRuTHikA..061@", id: 2 },
        { email: "sanjayvijay20051512@gmail.com", password: "KiRuTHikA..061@", id: 3 }
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(students));
}

// ==========================
// Helper Functions
// ==========================
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function getAdmins() {
    return JSON.parse(localStorage.getItem(ADMINS_KEY)) || [];
}

function getComplaints() {
    return JSON.parse(localStorage.getItem(COMPLAINTS_KEY)) || [];
}

function saveComplaints(complaints) {
    localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

function getCurrentAdmin() {
    return JSON.parse(localStorage.getItem("currentAdmin"));
}

// ==========================
// Student Login
// ==========================
function studentLogin(email, password) {
    const users = getUsers();
    const user = users.find(u => 
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password.trim()
    );

    if (user) {
        localStorage.setItem("currentUser", JSON.stringify(user));
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid login! Make sure email/password match exactly.");
    }
}

// ==========================
// Admin Login
// ==========================
function adminLogin(username, password) {
    const admins = getAdmins();
    const admin = admins.find(a => 
        a.username.toLowerCase() === username.trim().toLowerCase() &&
        a.password === password.trim()
    );

    if (admin) {
        localStorage.setItem("currentAdmin", JSON.stringify(admin));
        window.location.href = "admin_dashboard.html";
    } else {
        alert("Invalid admin login!");
    }
}

// ==========================
// Raise Complaint
// ==========================
function raiseComplaint(title, category, target) {
    const user = getCurrentUser();
    if (!user) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    const complaints = getComplaints();
    const trackingId = Math.random().toString(36).substring(2,10).toUpperCase();

    complaints.push({
        trackingId: trackingId,
        userId: user.id,
        title: title,
        category: category,
        target: target,
        status: "Pending",
        response: ""
    });

    saveComplaints(complaints);
    alert(`Complaint submitted successfully! Tracking ID: ${trackingId}`);
}

// ==========================
// Track Complaint
// ==========================
function trackComplaint(trackingId) {
    const complaints = getComplaints();
    const complaint = complaints.find(c => c.trackingId.toUpperCase() === trackingId.trim().toUpperCase());

    if (!complaint) {
        alert("Invalid Tracking ID!");
        return null;
    }
    return complaint;
}

// ==========================
// Admin Respond
// ==========================
function respondComplaint(trackingId, response) {
    const admin = getCurrentAdmin();
    if (!admin) {
        alert("Please login as admin first!");
        window.location.href = "admin_login.html";
        return;
    }

    const complaints = getComplaints();
    const complaint = complaints.find(c => c.trackingId.toUpperCase() === trackingId.trim().toUpperCase());

    if (!complaint) {
        alert("Tracking ID not found!");
        return;
    }

    complaint.response = response;
    complaint.status = "Resolved";
    saveComplaints(complaints);
    alert("Response submitted successfully!");
}

// ==========================
// Logout
// ==========================
function logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("currentAdmin");
    window.location.href = "index.html";
}

// ==========================
// Ensure User/Admin Logged In
// ==========================
function ensureStudentLoggedIn() {
    if (!getCurrentUser()) {
        alert("Please login first!");
        window.location.href = "login.html";
    }
}

function ensureAdminLoggedIn() {
    if (!getCurrentAdmin()) {
        alert("Please login as admin!");
        window.location.href = "admin_login.html";
    }
}