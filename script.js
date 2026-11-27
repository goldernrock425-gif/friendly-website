// Demo-only entry counter. It resets when the page is refreshed.
let entries = 0;
const entryCount = document.getElementById("entryCount");
const notice = document.getElementById("notice");

document.querySelectorAll(".add-entry").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.disabled) return;
    entries += 1;
    entryCount.textContent = entries;
    button.textContent = "Added";
    button.disabled = true;
    notice.textContent = `${button.dataset.entry} added as a sample demo entry.`;
  });
});

document.querySelectorAll(".login-icon").forEach((button) => {
  button.addEventListener("click", () => {
    notice.textContent = "Sign-in is disabled in this demo. No credentials are requested or stored.";
  });
});
