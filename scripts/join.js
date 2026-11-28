// Set timestamp hidden field
const timestampField = document.querySelector("#timestamp");
if (timestampField) {
  timestampField.value = new Date().toISOString();
}

// Open dialogs
document.querySelectorAll("[data-dialog]").forEach(button => {
  button.addEventListener("click", () => {
    const dialogId = button.getAttribute("data-dialog");
    const dialog = document.getElementById(dialogId);
    if (dialog) dialog.showModal();
  });
});

// Close dialogs
document.querySelectorAll(".close-dialog").forEach(button => {
  button.addEventListener("click", () => {
    const dialog = button.closest("dialog");
    if (dialog) dialog.close();
  });
});

// Close dialog when clicking backdrop
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
});
