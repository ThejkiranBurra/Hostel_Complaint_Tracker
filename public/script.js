const API = "http://localhost:3000/complaints";

// Shared Logic
async function fetchComplaints() {
  try {
    const res = await fetch(API);
    return await res.json();
  } catch (error) {
    console.error("Error fetching complaints:", error);
    return [];
  }
}

/* -------------------------------------------------------------------------- */
/*                                USER PAGE LOGIC                             */
/* -------------------------------------------------------------------------- */
const complaintForm = document.getElementById("complaintForm");

if (complaintForm) {
  complaintForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("fullname");
    const hostelInput = document.getElementById("hostel");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const descriptionInput = document.getElementById("description");

    const complaint = {
      fullname: nameInput.value,
      hostel: hostelInput.value,
      email: emailInput.value,
      subject: subjectInput.value,
      description: descriptionInput.value
    };

    try {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(complaint)
      });

      alert("Complaint Submitted Successfully!");
      complaintForm.reset();
    } catch (error) {
      console.error("Error submitting complaint:", error);
      alert("Failed to submit complaint. Please try again.");
    }
  });
}

/* -------------------------------------------------------------------------- */
/*                               ADMIN PAGE LOGIC                             */
/* -------------------------------------------------------------------------- */
const complaintsContainer = document.getElementById("complaints");
let allComplaints = []; // Global state to store fetched complaints

if (complaintsContainer) {
  // Initialize Admin Dashboard
  loadComplaints();
}

async function loadComplaints() {
  allComplaints = await fetchComplaints();
  renderComplaints(allComplaints);
  updateStats(allComplaints);
}

function renderComplaints(complaints) {
  complaintsContainer.innerHTML = "";

  if (complaints.length === 0) {
    complaintsContainer.innerHTML = "<p>No complaints found.</p>";
    return;
  }

  complaints.forEach(c => {
    const div = document.createElement("div");
    div.className = "card-row"; // Changed class name to distinguish
    div.classList.add(c.status ? c.status.toLowerCase() : 'pending');

    div.innerHTML = `
      <div class="row-left">
        <div class="row-header">
            <span class="row-id">#${c.id}</span>
            <span class="row-status status-${c.status ? c.status.toLowerCase() : 'pending'}">${c.status || 'pending'}</span>
        </div>
        <h3 class="row-subject">${c.subject}</h3>
        <div class="row-meta">
            <span><i class="user-icon">👤</i> ${c.fullname}</span>
            <span><i class="email-icon">✉️</i> ${c.email}</span>
            <span><i class="hostel-icon">🏠</i> ${c.hostel}</span>
        </div>
        <p class="row-description">${c.description}</p>
      </div>
      
      <div class="row-actions">
        <select onchange="updateStatus('${c.id}', this.value)" class="status-select">
          <option value="pending" ${c.status === 'pending' ? 'selected' : ''}>Pending</option>
          <option value="resolved" ${c.status === 'resolved' ? 'selected' : ''}>Resolved</option>
          <option value="rejected" ${c.status === 'rejected' ? 'selected' : ''}>Rejected</option>
        </select>
        <button class="btn-delete" onclick="deleteComplaint('${c.id}')" title="Delete">🗑️</button>
      </div>
    `;

    complaintsContainer.appendChild(div);
  });
}

function updateStats(complaints) {
  const total = complaints.length;
  const pending = complaints.filter(c => c.status === 'pending').length;
  const resolved = complaints.filter(c => c.status === 'resolved').length;
  const rejected = complaints.filter(c => c.status === 'rejected').length;

  document.getElementById("totalCount").textContent = total;
  document.getElementById("pendingCount").textContent = pending;
  document.getElementById("resolvedCount").textContent = resolved;
  document.getElementById("rejectedCount").textContent = rejected;
}

// Global function for filter buttons
window.filterStatus = function (status) {
  if (status === 'all') {
    renderComplaints(allComplaints);
  } else {
    const filtered = allComplaints.filter(c => c.status === status);
    renderComplaints(filtered);
  }
};

// Search Functionality
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function performSearch() {
  const term = searchInput.value.toLowerCase();
  const filtered = allComplaints.filter(c =>
    c.id.toString().includes(term) ||
    c.fullname.toLowerCase().includes(term) ||
    c.subject.toLowerCase().includes(term)
  );
  renderComplaints(filtered);
}

if (searchInput) {
  searchInput.addEventListener("input", performSearch);
}

if (searchBtn) {
  searchBtn.addEventListener("click", performSearch);
}

// Global function to be called from HTML
window.updateStatus = async function (id, status) {
  try {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "admin123"
      },
      body: JSON.stringify({ status })
    });
    // Refresh data to ensure consistency
    loadComplaints();
  } catch (error) {
    console.error("Error updating status:", error);
    alert("Failed to update status.");
  }
};

// Global function to be called from HTML
window.deleteComplaint = async function (id) {
  if (!confirm("Are you sure you want to delete this complaint?")) return;

  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": "admin123"
      }
    });
    loadComplaints();
  } catch (error) {
    console.error("Error deleting complaint:", error);
    alert("Failed to delete complaint.");
  }
};
