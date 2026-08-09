const API = "/api";

const state = {
  type: "",
  category: "",
  status: "open",
  q: "",
};

const CATEGORY_LABELS = {
  electronics: "Electronics",
  bag: "Bag / Backpack",
  "id-cards": "ID / Cards / Documents",
  keys: "Keys",
  clothing: "Clothing / Accessories",
  books: "Books / Stationery",
  jewelry: "Jewelry",
  other: "Other",
};

// ---------- DOM refs ----------
const board = document.getElementById("board");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusFilter = document.getElementById("statusFilter");
const tabs = document.querySelectorAll(".tab");

const postModalOverlay = document.getElementById("postModalOverlay");
const detailModalOverlay = document.getElementById("detailModalOverlay");
const postForm = document.getElementById("postForm");
const imageField = document.getElementById("imageField");
const imagePreview = document.getElementById("imagePreview");
const toast = document.getElementById("toast");

let pendingImageData = null;

// ---------- Helpers ----------
function debounce(fn, wait) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function formatDate(iso) {
  if (!iso) return null;
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function timeAgo(iso) {
  const then = new Date(iso.replace(" ", "T") + "Z");
  const diffMs = Date.now() - then.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

// ---------- Fetch & render ----------
async function loadStats() {
  try {
    const res = await fetch(`${API}/stats`);
    const data = await res.json();
    document.getElementById("statOpen").textContent = data.open;
    document.getElementById("statResolved").textContent = data.resolved;
    document.getElementById("statTotal").textContent = data.total;
  } catch (err) {
    console.error("Failed to load stats", err);
  }
}

async function loadItems() {
  const params = new URLSearchParams();
  if (state.type) params.set("type", state.type);
  if (state.category) params.set("category", state.category);
  if (state.status) params.set("status", state.status);
  if (state.q) params.set("q", state.q);

  try {
    const res = await fetch(`${API}/items?${params.toString()}`);
    const items = await res.json();
    renderBoard(items);
  } catch (err) {
    console.error("Failed to load items", err);
    board.innerHTML = "";
    emptyState.hidden = false;
    emptyState.querySelector(".empty-title").textContent =
      "Couldn't reach the board.";
    emptyState.querySelector(".empty-sub").textContent =
      "Check your connection and try again.";
  }
}

function renderBoard(items) {
  board.innerHTML = "";
  if (!items.length) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${item.title}, ${item.type}`);

    const imageHtml = item.image_data
      ? `<img class="card-image" src="${item.image_data}" alt="${escapeHtml(item.title)}" />`
      : "";

    const dateLabel = item.type === "lost" ? "Last seen" : "Found on";
    const dateVal = formatDate(item.event_date);

    card.innerHTML = `
      <div class="card-pin"></div>
      ${item.status === "resolved" ? '<span class="card-status">✓ REUNITED</span>' : ""}
      <span class="card-tag ${item.type}">${item.type.toUpperCase()}</span>
      ${imageHtml}
      <h3 class="card-title">${escapeHtml(item.title)}</h3>
      <div class="card-meta">
        <span>📍 ${escapeHtml(item.location)}</span>
        ${dateVal ? `<span>🗓 ${dateLabel.toLowerCase()}: ${dateVal}</span>` : ""}
        <span>⏱ posted ${timeAgo(item.created_at)}</span>
      </div>
      ${item.description ? `<p class="card-desc">${escapeHtml(item.description)}</p>` : ""}
    `;

    card.addEventListener("click", () => openDetail(item.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetail(item.id);
      }
    });

    board.appendChild(card);
  }
}

// ---------- Detail modal ----------
async function openDetail(id) {
  try {
    const res = await fetch(`${API}/items/${id}`);
    if (!res.ok) throw new Error("not found");
    const item = await res.json();
    renderDetail(item);
    detailModalOverlay.hidden = false;
  } catch (err) {
    showToast("Couldn't load that notice.");
  }
}

function renderDetail(item) {
  const content = document.getElementById("detailContent");
  const dateLabel = item.type === "lost" ? "Last seen" : "Found on";
  const dateVal = formatDate(item.event_date);

  content.innerHTML = `
    ${item.status === "resolved" ? '<span class="detail-resolved-badge">✓ Reunited with owner</span>' : ""}
    <span class="card-tag ${item.type} detail-tag">${item.type.toUpperCase()}</span>
    ${item.image_data ? `<img class="detail-image" src="${item.image_data}" alt="${escapeHtml(item.title)}" />` : ""}
    <h2 class="detail-title">${escapeHtml(item.title)}</h2>
    <div class="detail-meta">
      <span>📂 ${CATEGORY_LABELS[item.category] || item.category}</span>
      <span>📍 ${escapeHtml(item.location)}</span>
      ${dateVal ? `<span>🗓 ${dateLabel}: ${dateVal}</span>` : ""}
      <span>⏱ Posted ${timeAgo(item.created_at)}</span>
    </div>
    ${item.description ? `<p class="detail-desc">${escapeHtml(item.description)}</p>` : ""}
    <div class="detail-contact">
      <p class="contact-label">Contact</p>
      <p><strong>${escapeHtml(item.contact_name)}</strong></p>
      <p>${escapeHtml(item.contact_info)}</p>
    </div>
    ${item.status === "open" ? `<button class="btn btn-primary btn-full" id="resolveBtn">Mark as reunited</button>` : ""}
  `;

  const resolveBtn = document.getElementById("resolveBtn");
  if (resolveBtn) {
    resolveBtn.addEventListener("click", async () => {
      resolveBtn.disabled = true;
      resolveBtn.textContent = "Updating…";
      try {
        await fetch(`${API}/items/${item.id}/status`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "resolved" }),
        });
        showToast("Marked as reunited 🎉");
        closeDetail();
        loadItems();
        loadStats();
      } catch (err) {
        showToast("Something went wrong. Try again.");
        resolveBtn.disabled = false;
        resolveBtn.textContent = "Mark as reunited";
      }
    });
  }
}

function closeDetail() {
  detailModalOverlay.hidden = true;
}

// ---------- Post modal ----------
function openPostModal(type) {
  postForm.reset();
  pendingImageData = null;
  imagePreview.hidden = true;
  imagePreview.src = "";

  document.getElementById("typeField").value = type;
  const isLost = type === "lost";
  document.getElementById("postModalTitle").textContent = isLost
    ? "I lost something"
    : "I found something";
  document.getElementById("postModalEyebrow").textContent = isLost
    ? "REPORT A LOSS"
    : "REPORT A FIND";
  document.getElementById("locationLabel").textContent = isLost
    ? "Where lost"
    : "Where found";
  document.getElementById("dateLabel").textContent = isLost
    ? "When lost (approx.)"
    : "When found";
  document.getElementById("locationField").placeholder = isLost
    ? "e.g. Block C canteen"
    : "e.g. Library, 2nd floor";
  document.getElementById("contactNameField").placeholder = isLost
    ? "So a finder knows who to contact"
    : "So the owner knows who to contact";
  document.getElementById("formNote").textContent = isLost
    ? "This goes on the public board - only share contact info you're comfortable posting."
    : "This goes on the public board - the owner will use this to reach you.";
  document.getElementById("submitBtn").textContent = isLost
    ? "Post to the board"
    : "Post to the board";

  postModalOverlay.hidden = false;
  document.getElementById("titleField").focus();
}

function closePostModal() {
  postModalOverlay.hidden = true;
}

imageField.addEventListener("change", () => {
  const file = imageField.files[0];
  if (!file) {
    pendingImageData = null;
    imagePreview.hidden = true;
    return;
  }
  if (file.size > 4 * 1024 * 1024) {
    showToast("Please choose an image under 4MB.");
    imageField.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    pendingImageData = reader.result;
    imagePreview.src = reader.result;
    imagePreview.hidden = false;
  };
  reader.readAsDataURL(file);
});

postForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Posting…";

  const payload = {
    type: document.getElementById("typeField").value,
    title: document.getElementById("titleField").value.trim(),
    category: document.getElementById("categoryField").value,
    location: document.getElementById("locationField").value.trim(),
    event_date: document.getElementById("dateField").value || null,
    description: document.getElementById("descriptionField").value.trim(),
    contact_name: document.getElementById("contactNameField").value.trim(),
    contact_info: document.getElementById("contactInfoField").value.trim(),
    image_data: pendingImageData,
  };

  try {
    const res = await fetch(`${API}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Failed to post");
    }
    closePostModal();
    showToast(
      payload.type === "lost"
        ? "Posted — fingers crossed! 🤞"
        : "Posted — thank you for looking out 🙌",
    );
    state.status = "open";
    statusFilter.value = "open";
    loadItems();
    loadStats();
  } catch (err) {
    showToast(err.message || "Something went wrong. Try again.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Post to the board";
  }
});

// ---------- Event wiring ----------
document
  .getElementById("openLostBtn")
  .addEventListener("click", () => openPostModal("lost"));
document
  .getElementById("openFoundBtn")
  .addEventListener("click", () => openPostModal("found"));
document
  .getElementById("closePostModal")
  .addEventListener("click", closePostModal);
document
  .getElementById("closeDetailModal")
  .addEventListener("click", closeDetail);

postModalOverlay.addEventListener("click", (e) => {
  if (e.target === postModalOverlay) closePostModal();
});
detailModalOverlay.addEventListener("click", (e) => {
  if (e.target === detailModalOverlay) closeDetail();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePostModal();
    closeDetail();
  }
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    state.type = tab.dataset.type;
    loadItems();
  });
});

searchInput.addEventListener(
  "input",
  debounce((e) => {
    state.q = e.target.value.trim();
    loadItems();
  }, 300),
);

categoryFilter.addEventListener("change", (e) => {
  state.category = e.target.value;
  loadItems();
});

statusFilter.addEventListener("change", (e) => {
  state.status = e.target.value;
  loadItems();
});

// ---------- Init ----------
loadStats();
loadItems();
