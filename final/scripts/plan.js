// ===== Footer =====
const yearEl = document.getElementById("currentyear");
if (yearEl) yearEl.textContent = new Date().getFullYear();
const modEl = document.getElementById("lastModified");
if (modEl) modEl.textContent = document.lastModified;

// ===== Show results from URL (if form uses GET) =====
const params = new URLSearchParams(window.location.search);
const resultsBox = document.getElementById("form-results")
  || document.getElementById("results")
  || document.querySelector(".form-results");

function showResults(data) {
  if (!resultsBox) return;
  resultsBox.style.display = "block";
  resultsBox.innerHTML = `
    <h3>Thank you, ${data.name || ""}!</h3>
    <p>Your trip request has been received.</p>
    <p><strong>Name:</strong> ${data.name || ""}</p>
    <p><strong>Email:</strong> ${data.email || ""}</p>
    <p><strong>Park / Destination:</strong> ${data.park || data.destination || ""}</p>
    <p><strong>Travel Date:</strong> ${data.date || ""}</p>
    <p><strong>Travelers:</strong> ${data.travelers || ""}</p>
    <p><strong>Interest:</strong> ${data.interest || ""}</p>
    <p><strong>Message:</strong> ${data.message || ""}</p>
    <p><a href="plan.html">Plan another trip →</a></p>
  `;
  // Hide the form after submit so results are clear
  const form = document.querySelector("form");
  if (form) form.style.display = "none";
  window.scrollTo(0, 0);
}

// If page loaded with ?name=... in URL, show it
if (params.has("name")) {
  showResults({
    name: params.get("name"),
    email: params.get("email"),
    park: params.get("park") || params.get("destination"),
    date: params.get("date"),
    travelers: params.get("travelers"),
    interest: params.get("interest"),
    message: params.get("message")
  });
}

// ===== Handle form submit on same page =====
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    // If form has method="get" and action, let browser go to ?name=...
    // Otherwise show results instantly without reloading
    const method = (form.getAttribute("method") || "get").toLowerCase();
    if (method === "get") return; // browser will reload with params, handled above

    e.preventDefault();
    const data = new FormData(form);
    showResults({
      name: data.get("name"),
      email: data.get("email"),
      park: data.get("park") || data.get("destination"),
      date: data.get("date"),
      travelers: data.get("travelers"),
      interest: data.get("interest"),
      message: data.get("message")
    });
    // Save last trip - Local Storage
    localStorage.setItem("uganda-last-trip", JSON.stringify(Object.fromEntries(data)));
  });
}
