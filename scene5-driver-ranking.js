
(function () {
  if (window.__XLP_SCENE5_DRIVER_RANKING_SAFE__) return;
  window.__XLP_SCENE5_DRIVER_RANKING_SAFE__ = true;

  const driverData = [
    ["access", "🚶", "15-min accessibility", 8, "#4A9FF5"],
    ["demo", "👥", "Socio-demographics", 4, "#E75AA6"],
    ["form", "🏙️", "Urban environment", 2, "#6C8EF2"],
    ["governance", "🏛️", "Governance", 1, "#9A7AE6"],
    ["climate", "🌡️", "Climatic heat regime", 1, "#F59A57"]
  ];

  function injectStyle() {
    const old = document.getElementById("scene5-driver-ranking-solid-style");
    if (old) old.remove();

    const style = document.createElement("style");
    style.id = "scene5-driver-ranking-solid-style";
    style.textContent = `
      #scene-driver-ranking .driver-ranking-title {
        font-size: clamp(42px, 4.6vw, 62px) !important;
        letter-spacing: -0.05em !important;
        line-height: 0.98 !important;
      }

      #scene-driver-ranking .driver-bar-fill {
        width: var(--w) !important;
        background: var(--bar-color) !important;
        background-image: none !important;
        box-shadow: none !important;
        color: transparent !important;
        font-size: 0 !important;
      }

      #scene-driver-ranking .driver-bar-fill.access,
      #scene-driver-ranking .driver-bar-fill.demo,
      #scene-driver-ranking .driver-bar-fill.form,
      #scene-driver-ranking .driver-bar-fill.governance,
      #scene-driver-ranking .driver-bar-fill.climate {
        background: var(--bar-color) !important;
        background-image: none !important;
      }

      #scene-driver-ranking .driver-desc {
        display: none !important;
      }

      #scene-driver-ranking .driver-ranking-unit {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  function makeSection() {
    const max = 8;

    const rows = driverData.map(([key, icon, name, count, color]) => `
      <div class="driver-bar-row" data-key="${key}">
        <div class="driver-label">
          <div class="driver-icon">${icon}</div>
          <div>
            <div class="driver-name">${name}</div>
          </div>
        </div>
        <div class="driver-bar-track">
          <div
            class="driver-bar-fill ${key}"
            style="--w:${Math.round(count / max * 100)}%; --bar-color:${color};"
          ></div>
        </div>
      </div>
    `).join("");

    return `
      <section id="scene-driver-ranking" class="driver-ranking-section">
        <div class="driver-ranking-shell">
          <div class="driver-ranking-kicker">Driver ranking</div>
          <h2 class="driver-ranking-title">Which driver matters most?</h2>
          <p class="driver-ranking-subtitle">The strongest signal is not temperature itself.</p>

          <div class="driver-ranking-main-card">
            <div class="driver-ranking-card-head">
              <div>
                <h3>Top driver families</h3>
                <p>Number of mechanisms where each driver family ranks first.</p>
              </div>
            </div>
            <div class="driver-bar-list">${rows}</div>
          </div>

          <div class="driver-headline-box">
            <div class="driver-headline-icon">💡</div>
            <p><strong>Key message:</strong> access to relief and social exposure explain heat perception better than city-level heat alone.</p>
          </div>
        </div>
      </section>
    `;
  }

  function findTitleAnchor() {
    return (
      document.getElementById("scene5-driver-title-wrapper") ||
      document.getElementById("scene-driver-title")
    );
  }

  function ensure() {
    injectStyle();

    const anchor = findTitleAnchor();
    if (!anchor) return false;

    document.getElementById("scene-driver-ranking")?.remove();
    document.getElementById("scene5-driver-ranking-wrapper")?.remove();

    const wrapper = document.createElement("div");
    wrapper.id = "scene5-driver-ranking-wrapper";
    wrapper.innerHTML = makeSection();

    anchor.insertAdjacentElement("afterend", wrapper);
    return true;
  }

  function boot() {
    let tries = 0;

    const timer = setInterval(function () {
      tries += 1;
      const ok = ensure();

      if (ok || tries > 120) {
        clearInterval(timer);
      }
    }, 120);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.addEventListener("load", boot);
})();
