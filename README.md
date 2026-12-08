# Amazon Desktop Website Share Menu Redesign (Issue #01)

Desktop web UI/UX audit, QA checklist, interactive demos, and live-page browser injector for the Amazon Product Detail Page (PDP) Share control — tested on **Fire TV Stick HD** (`ASIN: B0DVJF7528`).

- **Scope:** Amazon desktop website only (not mobile app)
- **Component Demo (Live):** [https://shoaibsaifi12.github.io/amazon-desktop-share-redesign/](https://shoaibsaifi12.github.io/amazon-desktop-share-redesign/)
- **Full Amazon PDP Clone (Live):** [https://shoaibsaifi12.github.io/amazon-desktop-share-redesign/amazon-firetv-pdp-clone.html](https://shoaibsaifi12.github.io/amazon-desktop-share-redesign/amazon-firetv-pdp-clone.html)
- **Spec & QA Doc (4 Pages):** [Amazon_PDP_Issue_01_Share_Menu_Redesign-v6.docx](docs/Amazon_PDP_Issue_01_Share_Menu_Redesign-v6.docx)
  
![Before vs After comparison on Amazon desktop PDP](assets/before-after-comparison.png)

## Why Change It?

* **Missing top global apps:** Desktop Share only lists Email, Pinterest, Facebook, X, and Copy Link — no **WhatsApp** or **Instagram**.
* **Extra steps cause drop-off:** Copying a link, switching tabs/apps, and pasting manually adds friction where users get distracted and forget to share.
* **Pointer mismatch & overlap:** Left thumbnails switch on hover, but Share forces a click and drops a tall text box over the product photo.

## What Changes

![Full-page live prototype mockup on Amazon desktop](assets/live-prototype-test.png)

* **Channel order:** `WhatsApp, Instagram, X, Facebook, Pinterest, Email | Copy Link` (Pinterest kept before Email).
* **Direct launches:** WhatsApp opens `wa.me` with title + link; Instagram opens **Instagram Direct** (`instagram.com/direct/inbox/`) in a new tab while copying the link to clipboard.
* **Hover timers:** **240ms** open delay / **500ms** exit grace + transparent CSS bridge + click/keyboard fallback.
* **Accessible (WCAG 2.1 AA):** `aria-label`, focus rings, hover/focus tooltips, `Escape` close, and `aria-live="polite"` toast.

---

## Try It Yourself (Demos & Live Amazon Website)

Anyone can inspect the redesign in two standalone demos **or test it directly on any live Amazon.in / Amazon.com product page** in their own browser.

### 1. Run the Standalone Demos (Local or GitHub Pages)
1. Open **`index.html`** for the compact component-only demo, or **`amazon-firetv-pdp-clone.html`** for the full 3-column Amazon product page clone.
2. Hover over the **Share** icon (top right of the product image) to test the 240ms open delay, 500ms exit grace, tooltips, and direct WhatsApp / Instagram Direct actions.
3. Use the **Before / After** toggle to compare against Amazon's default click dropdown.

### 2. Test Directly on a Live Amazon Page (Chrome / Edge Extension)
1. Clone or download this repository so you have the **`live-extension/`** folder locally.
2. Open `chrome://extensions` in Chrome (or `edge://extensions` in Microsoft Edge) and turn on **Developer mode**.
3. Click **Load unpacked** and select the **`live-extension/`** folder.
4. Open any live product page on `amazon.in` or `amazon.com` and hover over Amazon's real Share icon (it automatically grabs the page's real title and clean `/dp/<ASIN>` URL).
5. Use the **Share Redesign: ON / OFF** pill in the bottom-right corner to compare live against Amazon's default menu.

### 3. Quick One-Time Test on Live Amazon (DevTools Console — No Install)
1. Open any live product page on `amazon.in` or `amazon.com` and press **`F12`** → **Console** tab.
2. If Chrome blocks pasting, type `allow pasting` and press **Enter**.
3. Copy the full script from [`live-tester/amazon-live-console-injector.js`](live-tester/amazon-live-console-injector.js), paste it into the Console, and press **Enter**.
4. Hover over Amazon's Share icon to test live; refresh the page to reset.

*(Live tests run strictly inside your local browser session and do not touch Amazon's servers.)*

---

## Repository Structure

```text
.
├── index.html                                           # Standalone component Before/After demo
├── amazon-firetv-pdp-clone.html                         # Full 3-column Amazon Fire TV Stick HD clone
├── README.md                                            # Summary & run instructions
├── assets/
│   ├── before-after-comparison.png                      # Side-by-side comparison visual
│   ├── live-prototype-test.png                          # Full-page desktop mockup
│   └── live-before-amazon.png                           # Original Amazon desktop screenshot
├── live-extension/                                      # Unpacked Chrome/Edge extension for live testing
│   ├── manifest.json
│   ├── styles.css
│   └── content.js
├── live-tester/
│   └── amazon-live-console-injector.js                  # One-paste DevTools live page tester
└── docs/
    └── Amazon_PDP_Issue_01_Share_Menu_Redesign-v6.docx  # 4-page scannable spec, QA & test guide
```

## Author

**Shoaib Saifi** - [LinkedIn](https://www.linkedin.com/in/shoaib-saifi-ba476a187/)
