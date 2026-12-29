(async function () {
  const id = new URLSearchParams(location.search).get("session_id");
  const copy = document.getElementById("success-copy");
  if (!id) return;
  try {
    const res = await fetch("/session-status?session_id=" + encodeURIComponent(id));
    const data = await res.json();
    if (data.payment_status === "paid") {
      soClearCart();
      if (copy) {
        copy.textContent = "Payment received. We print and inspect in-house, then ship in 1–2 business days. A receipt is on its way to your email.";
      }
    } else if (copy && data.payment_status) {
      copy.textContent = "Checkout status: " + data.payment_status + ". If this stays unpaid, the card was not charged.";
    }
  } catch (err) {
    // Leave the cart intact unless payment is confirmed.
  }
})();
