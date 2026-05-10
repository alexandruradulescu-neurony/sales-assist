/* avatars.js — auto-applies pravatar.cc faces to .av and .photo elements.
 * Falls back to DiceBear "personas" SVG if pravatar fails to load.
 *
 * Each element gets a face seeded by its visible initials/text, so the same
 * person renders consistently across every screen.
 *
 * Skips:
 *   - elements with data-no-avatar="1"
 *   - elements whose seed text is empty after trim
 *   - the brand tile in the sidebar (it has class "brand-tile" or "icon-tile")
 */
(function () {
  const PRAVATAR = (seed) =>
    `https://i.pravatar.cc/120?u=${encodeURIComponent(seed)}`;
  const DICEBEAR = (seed) =>
    `https://api.dicebear.com/9.x/personas/svg?seed=${encodeURIComponent(
      seed
    )}&backgroundType=solid&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;

  // Manual overrides: seed text → direct image URL.
  // Used when the auto-seed gives a portrait that doesn't match the person.
  // External photo services (pravatar, randomuser) are blocked from this
  // origin, so overrides use DiceBear with explicit feature flags instead.
  const OVERRIDES = {
    "DC": "https://api.dicebear.com/9.x/avataaars/svg?seed=DanMale&top=shortFlat&facialHair=beardLight&backgroundColor=b6e3f4",
    "Dan Cantaragiu": "https://api.dicebear.com/9.x/avataaars/svg?seed=DanMale&top=shortFlat&facialHair=beardLight&backgroundColor=b6e3f4",
  };

  const SKIP_CLASSES = ["brand-tile", "icon-tile", "company", "logo"];

  function seedFor(el) {
    // Prefer explicit data-seed, then aria-label, then innerText
    const explicit = el.getAttribute("data-seed");
    if (explicit) return explicit.trim();
    const aria = el.getAttribute("aria-label");
    if (aria) return aria.trim();
    const txt = (el.textContent || "").trim();
    return txt;
  }

  function shouldSkip(el) {
    if (el.dataset.avatarApplied) return true;
    if (el.dataset.noAvatar) return true;
    for (const cls of SKIP_CLASSES) if (el.classList.contains(cls)) return true;
    return false;
  }

  function apply(el) {
    if (shouldSkip(el)) return;
    const seed = seedFor(el);
    if (!seed) return;

    el.dataset.avatarApplied = "1";

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.referrerPolicy = "no-referrer";

    const override = OVERRIDES[seed];
    const primary = override || PRAVATAR(seed);
    const fallback = DICEBEAR(seed);
    img.onload = () => paint(el, primary);
    img.onerror = () => {
      // Try dicebear as last resort
      const img2 = new Image();
      img2.onload = () => paint(el, fallback);
      img2.onerror = () => paint(el, fallback); // paint anyway so SVG inline can resolve
      img2.src = fallback;
    };
    img.src = primary;
  }

  function paint(el, url) {
    el.style.backgroundImage = `url("${url}")`;
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";
    el.style.backgroundRepeat = "no-repeat";
    el.style.color = "transparent";
    el.style.textShadow = "none";
    // Hide internal text/icon nodes so they don't sit over the face
    for (const child of el.children) {
      if (child instanceof HTMLElement) {
        child.style.opacity = "0";
        child.style.pointerEvents = "none";
      }
    }
  }

  function sweep(root = document) {
    const nodes = root.querySelectorAll(".av, .photo, .avatar-face");
    nodes.forEach(apply);
  }

  function start() {
    sweep();
    const obs = new MutationObserver((muts) => {
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          if (n.matches && (n.matches(".av") || n.matches(".photo") || n.matches(".avatar-face"))) {
            apply(n);
          }
          if (n.querySelectorAll) sweep(n);
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
