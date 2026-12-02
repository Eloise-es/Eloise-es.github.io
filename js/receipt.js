// Prints today's date and time at the top of the receipt, like a till would.
const stamp = document.querySelector("[data-now]");
if (stamp) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  stamp.textContent =
    `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}` +
    `  ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}
