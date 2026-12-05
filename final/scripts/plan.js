document.getElementById("currentyear").textContent = new Date().getFullYear();
document.getElementById("lastModified").textContent = document.lastModified;

const params = new URLSearchParams(window.location.search);
const out = document.getElementById("form-results");
if (out && params.has("name")) {
  out.innerHTML = `
    <h3>Thank you, ${params.get("name")}!</h3>
    <p><strong>Email:</strong> ${params.get("email")}</p>
    <p><strong>Park:</strong> ${params.get("park")}</p>
    <p><strong>Date:</strong> ${params.get("date")}</p>
    <p><strong>Travelers:</strong> ${params.get("travelers")}</p>
    <p><strong>Interest:</strong> ${params.get("interest")}</p>
    <p><strong>Message:</strong> ${params.get("message")}</p>
  `;
}
