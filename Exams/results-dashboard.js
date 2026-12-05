(() => {
  const modal = document.querySelector("#detailsModal");
  const close = document.querySelector("#closeModalBtn");
  const background = [...document.querySelectorAll("body > header, body > main")];
  let opener;
  let open = false;

  new MutationObserver(() => {
    const visible = !modal.classList.contains("hidden");
    if (visible === open) return;
    open = visible;
    if (open) opener = document.activeElement;
    background.forEach(element => { element.inert = open; });
    if (open) {
      modal.querySelector(".modal-card").scrollTop = 0;
      close.focus({ preventScroll: true });
    } else {
      (opener?.isConnected && opener !== document.body ? opener : document.querySelector("#loadBtn"))?.focus({ preventScroll: true });
    }
  }).observe(modal, { attributes: true, attributeFilter: ["class"] });

  modal.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      close.click();
    } else if (event.key === "Tab") {
      const items = [...modal.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex="0"]')]
        .filter(item => !item.matches(":disabled") && item.getClientRects().length);
      const first = items[0];
      const last = items.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  });
})();
