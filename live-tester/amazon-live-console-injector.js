// Paste into Chrome/Edge DevTools Console (F12 -> Console) on any live Amazon.in / Amazon.com product page
(() => {
  const css = `/* Amazon Desktop Share Redesign - Live Site Injector (AMZ-PDP-UI-001) */
.amz-redesign-pill {
  position: fixed !important;
  z-index: 2147483640 !important;
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
  padding: 5px 8px !important;
  background: rgba(255, 255, 255, 0.98) !important;
  backdrop-filter: blur(8px) !important;
  border: 1px solid rgba(15, 17, 17, 0.14) !important;
  border-radius: 999px !important;
  box-shadow: 0 8px 24px rgba(15, 17, 17, 0.18) !important;
  opacity: 0 !important;
  pointer-events: none !important;
  transform: translateX(8px) scale(0.96) !important;
  transition: opacity 0.18s ease, transform 0.2s cubic-bezier(0.22, 1, 0.36, 1) !important;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
}
.amz-redesign-pill.open {
  opacity: 1 !important;
  pointer-events: auto !important;
  transform: translateX(0) scale(1) !important;
}
.amz-redesign-pill::after {
  content: "" !important;
  position: absolute !important;
  right: -16px !important;
  top: 0 !important;
  width: 18px !important;
  height: 100% !important;
}
.amz-redesign-btn {
  position: relative !important;
  width: 34px !important;
  height: 34px !important;
  border-radius: 50% !important;
  border: none !important;
  background: transparent !important;
  display: grid !important;
  place-items: center !important;
  cursor: pointer !important;
  padding: 0 !important;
  margin: 0 !important;
  transition: transform 0.15s ease, background 0.15s ease !important;
}
.amz-redesign-btn:hover {
  transform: translateY(-2px) scale(1.08) !important;
  background: #f0f2f2 !important;
}
.amz-redesign-btn:focus-visible {
  outline: 2px solid #007185 !important;
  outline-offset: 1px !important;
}
.amz-redesign-btn::after {
  content: attr(data-tooltip) !important;
  position: absolute !important;
  bottom: -30px !important;
  left: 50% !important;
  transform: translateX(-50%) translateY(-4px) !important;
  background: #111827 !important;
  color: #ffffff !important;
  font-size: 11px !important;
  font-weight: 600 !important;
  padding: 3px 8px !important;
  border-radius: 5px !important;
  white-space: nowrap !important;
  opacity: 0 !important;
  pointer-events: none !important;
  transition: opacity 0.14s ease, transform 0.14s ease !important;
}
.amz-redesign-btn:hover::after,
.amz-redesign-btn:focus-visible::after {
  opacity: 1 !important;
  transform: translateX(-50%) translateY(0) !important;
}
.amz-redesign-div {
  width: 1px !important;
  height: 20px !important;
  background: #e5e7eb !important;
  margin: 0 2px !important;
}
.amz-redesign-active-ring {
  outline: 2px solid #007185 !important;
  outline-offset: 1px !important;
  border-radius: 50% !important;
}
.amz-redesign-toast {
  position: fixed !important;
  bottom: 24px !important;
  left: 50% !important;
  transform: translateX(-50%) translateY(14px) !important;
  background: #111827 !important;
  color: #ffffff !important;
  padding: 10px 16px !important;
  border-radius: 8px !important;
  font-size: 13px !important;
  font-weight: 500 !important;
  opacity: 0 !important;
  pointer-events: none !important;
  transition: all 0.2s ease !important;
  box-shadow: 0 8px 24px rgba(15, 17, 17, 0.25) !important;
  z-index: 2147483647 !important;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
}
.amz-redesign-toast.show {
  opacity: 1 !important;
  transform: translateX(-50%) translateY(0) !important;
}
.amz-redesign-toggle {
  position: fixed !important;
  right: 16px !important;
  bottom: 16px !important;
  z-index: 2147483646 !important;
  background: #131921 !important;
  color: #ffffff !important;
  border: 1px solid #37475a !important;
  border-radius: 999px !important;
  padding: 7px 14px !important;
  font-size: 12px !important;
  font-weight: 600 !important;
  cursor: pointer !important;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.24) !important;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
}
.amz-redesign-toggle span { color: #22c55e !important; }
.amz-redesign-toggle.off span { color: #f87171 !important; }
`;
  if (!document.getElementById("amz-redesign-live-style")) {
    const st = document.createElement("style");
    st.id = "amz-redesign-live-style";
    st.textContent = css;
    document.head.appendChild(st);
  }
})();
(() => {
  if (window.__amzShareRedesignLoaded) return;
  window.__amzShareRedesignLoaded = true;

  const OPEN_DELAY_MS = 240;
  const EXIT_GRACE_MS = 500;
  let redesignEnabled = true;
  let openTimer = null;
  let closeTimer = null;
  let activeTrigger = null;

  function getProductInfo() {
    const titleEl = document.getElementById("productTitle");
    const title = titleEl ? titleEl.textContent.trim().replace(/\s+/g, " ") : document.title;
    const match = window.location.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
    const url = match ? `${window.location.origin}/dp/${match[1]}` : `${window.location.origin}${window.location.pathname}`;
    return { title, url };
  }

  function findAmazonShareButton() {
    const selectors = [
      '#ssf-primary-widget-desktop .ssf-share-trigger',
      '#ssf-primary-widget-desktop button',
      '#ssf-primary-widget-desktop a',
      '[data-action="ssf-share-icon"] button',
      '[data-action="ssf-share-icon"] a',
      '[data-action="ssf-share-icon"]',
      '.ssf-share-trigger',
      '#imageBlock button[aria-label*="Share" i]',
      '#imageBlock a[title*="Share" i]',
      '#leftCol button[aria-label*="Share" i]',
      '#leftCol a[title*="Share" i]'
    ];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && el.getBoundingClientRect().width > 0) return el;
    }
    return null;
  }

  const toast = document.createElement("div");
  toast.className = "amz-redesign-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);

  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  const pill = document.createElement("div");
  pill.className = "amz-redesign-pill";
  pill.setAttribute("role", "menu");
  pill.setAttribute("aria-label", "Share product");
  pill.innerHTML = `
    <button class="amz-redesign-btn" data-action="whatsapp" data-tooltip="WhatsApp" aria-label="Share on WhatsApp">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.77 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.7-.17 1.38z"/></svg>
    </button>
    <button class="amz-redesign-btn" data-action="instagram" data-tooltip="Instagram" aria-label="Share on Instagram Direct">
      <svg width="20" height="20" viewBox="0 0 24 24">
        <defs><linearGradient id="amzIgGrad" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#feda75"/><stop offset="35%" stop-color="#fa7e1e"/><stop offset="65%" stop-color="#d62976"/><stop offset="100%" stop-color="#4f5bd5"/></linearGradient></defs>
        <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#amzIgGrad)"/>
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="#fff" stroke-width="1.9"/>
        <circle cx="17.2" cy="6.8" r="1.2" fill="#fff"/>
      </svg>
    </button>
    <button class="amz-redesign-btn" data-action="x" data-tooltip="X" aria-label="Share on X">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="#0f1111"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    </button>
    <button class="amz-redesign-btn" data-action="facebook" data-tooltip="Facebook" aria-label="Share on Facebook">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2"><path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.77l-.44 2.9h-2.33V22c4.78-.75 8.43-4.91 8.43-9.93z"/></svg>
    </button>
    <button class="amz-redesign-btn" data-action="pinterest" data-tooltip="Pinterest" aria-label="Share on Pinterest">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#E60023"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.81 1.48 1.81 1.78 0 3.15-1.88 3.15-4.58 0-2.4-1.72-4.07-4.18-4.07-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.62-6.06 3.48 0 6.18 2.48 6.18 5.79 0 3.45-2.18 6.23-5.2 6.23-1.02 0-1.97-.53-2.3-1.15l-.62 2.38c-.23.87-.84 1.97-1.25 2.64.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2z"/></svg>
    </button>
    <button class="amz-redesign-btn" data-action="email" data-tooltip="Email" aria-label="Share via Email">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#374151" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
    </button>
    <div class="amz-redesign-div" aria-hidden="true"></div>
    <button class="amz-redesign-btn" data-action="copy" data-tooltip="Copy Link" aria-label="Copy product link">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f1111" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
    </button>
  `;
  document.body.appendChild(pill);

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "amz-redesign-toggle";
  toggleBtn.innerHTML = "Share Redesign: <span>ON</span>";
  toggleBtn.addEventListener("click", () => {
    redesignEnabled = !redesignEnabled;
    closePill();
    toggleBtn.classList.toggle("off", !redesignEnabled);
    toggleBtn.innerHTML = `Share Redesign: <span>${redesignEnabled ? "ON" : "OFF"}</span>`;
    showToast(redesignEnabled ? "Hover Share Redesign enabled" : "Restored default Amazon Share menu");
  });
  document.body.appendChild(toggleBtn);

  function positionPill(trigger) {
    const rect = trigger.getBoundingClientRect();
    const pillRect = pill.getBoundingClientRect();
    const pw = pillRect.width || 295;
    const ph = pillRect.height || 44;
    const top = Math.max(8, rect.top + (rect.height - ph) / 2);
    const left = Math.max(8, rect.left - pw - 10);
    pill.style.top = `${top}px`;
    pill.style.left = `${left}px`;
  }

  function openPill(trigger) {
    if (!redesignEnabled || !trigger) return;
    positionPill(trigger);
    pill.classList.add("open");
    trigger.classList.add("amz-redesign-active-ring");
    trigger.setAttribute("aria-expanded", "true");
  }

  function closePill() {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    pill.classList.remove("open");
    if (activeTrigger) {
      activeTrigger.classList.remove("amz-redesign-active-ring");
      activeTrigger.setAttribute("aria-expanded", "false");
    }
  }

  function scheduleOpen(trigger) {
    if (!redesignEnabled) return;
    clearTimeout(closeTimer);
    openTimer = setTimeout(() => openPill(trigger), OPEN_DELAY_MS);
  }

  function scheduleClose() {
    if (!redesignEnabled) return;
    clearTimeout(openTimer);
    closeTimer = setTimeout(closePill, EXIT_GRACE_MS);
  }

  pill.addEventListener("mouseenter", () => clearTimeout(closeTimer));
  pill.addEventListener("mouseleave", scheduleClose);

  pill.querySelectorAll("[data-action]").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const { title, url } = getProductInfo();
      const action = btn.dataset.action;
      const encodedText = encodeURIComponent(`${title} - ${url}`);
      const encodedUrl = encodeURIComponent(url);

      if (action === "whatsapp") {
        window.open(`https://wa.me/?text=${encodedText}`, "_blank", "noopener");
        showToast("Opening WhatsApp share...");
      } else if (action === "instagram") {
        window.open("https://www.instagram.com/direct/inbox/", "_blank", "noopener");
        await copyToClipboard(url);
        showToast("Link copied - opening Instagram Direct...");
      } else if (action === "x") {
        window.open(`https://twitter.com/intent/tweet?text=${encodedText}`, "_blank", "noopener");
      } else if (action === "facebook") {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, "_blank", "noopener");
      } else if (action === "pinterest") {
        window.open(`https://pinterest.com/pin/create/button/?url=${encodedUrl}`, "_blank", "noopener");
      } else if (action === "email") {
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodedText}`;
      } else if (action === "copy") {
        await copyToClipboard(url);
        showToast("Clean product link copied");
      }
      closePill();
    });
  });

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
  }

  document.addEventListener("click", (e) => {
    if (!pill.contains(e.target) && (!activeTrigger || !activeTrigger.contains(e.target))) {
      closePill();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePill();
  });
  window.addEventListener("scroll", () => {
    if (pill.classList.contains("open") && activeTrigger) positionPill(activeTrigger);
  }, { passive: true });
  window.addEventListener("resize", () => {
    if (pill.classList.contains("open") && activeTrigger) positionPill(activeTrigger);
  }, { passive: true });

  function attachToShareButton() {
    const trigger = findAmazonShareButton();
    if (!trigger || trigger.dataset.amzRedesignBound) return !!trigger;

    trigger.dataset.amzRedesignBound = "1";
    activeTrigger = trigger;

    trigger.addEventListener("mouseenter", () => scheduleOpen(trigger));
    trigger.addEventListener("mouseleave", scheduleClose);

    trigger.addEventListener("click", (e) => {
      if (!redesignEnabled) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      if (pill.classList.contains("open")) {
        closePill();
      } else {
        openPill(trigger);
      }
    }, true);

    return true;
  }

  if (!attachToShareButton()) {
    const obs = new MutationObserver(() => {
      if (attachToShareButton()) obs.disconnect();
    });
    obs.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => obs.disconnect(), 12000);
  }
})();
