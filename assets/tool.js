/* Shared helpers for all MYOS tool pages */
const $ = (id) => document.getElementById(id);
let toastTimer;
function showToast(message) {
  const toast = $("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
async function copyValue(value) {
  if (!value) { showToast("Nothing to copy yet"); return; }
  try {
    await navigator.clipboard.writeText(value);
    showToast("Copied to clipboard");
  } catch {
    const temp = document.createElement("textarea");
    temp.value = value; document.body.appendChild(temp); temp.select();
    document.execCommand("copy"); temp.remove(); showToast("Copied to clipboard");
  }
}
function setMessage(id, text, type = "") {
  const el = $(id); if (!el) return;
  el.textContent = text; el.className = `message ${type}`;
}
if ($("year")) $("year").textContent = new Date().getFullYear();
