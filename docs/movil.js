/* En el movil: boton flotante para volver a las secciones y capturas que se amplian al tocarlas (en el PC no cambia nada). */
(() => {
  const en = document.documentElement.lang.startsWith("en"), movil = matchMedia("(max-width:900px)");
  const T = en ? ["Sections", "Tap to enlarge", "Close", "Swipe to see it all. Tap to fit the screen."]
               : ["Secciones", "Toca para ampliar", "Cerrar", "Desliza para verla entera. Toca para ajustarla."];
  const css = document.createElement("style");
  css.textContent = `.ir-menu{display:none}
.ampliar{display:none}
@media (max-width:900px){
.ir-menu{display:flex;align-items:center;gap:8px;position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:20;min-height:46px;padding:0 18px;border-radius:999px;background:var(--ac);color:#1d0d00;font-weight:800;text-decoration:none;box-shadow:0 6px 22px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .2s}
.ir-menu.ver{opacity:1;pointer-events:auto}
.se-amplia{position:relative}
.se-amplia img{cursor:zoom-in}
.ampliar{display:block;position:absolute;right:10px;bottom:10px;padding:5px 10px;border-radius:999px;background:rgba(8,16,31,.88);border:1px solid rgba(255,255,255,.28);color:#fff;font-size:12.5px;font-weight:600;line-height:1.3;pointer-events:none}
}
.visor{position:fixed;inset:0;z-index:50;background:#05080f;display:flex;flex-direction:column}
.visor header{display:flex;align-items:center;gap:12px;padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top));color:#cfd8e6;font-size:14px;line-height:1.35}
.visor header span{flex:1}
.visor button{min-height:44px;padding:0 18px;border:0;border-radius:12px;background:var(--ac);color:#1d0d00;font:inherit;font-weight:800;font-size:15px}
.visor .marco{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;display:flex}
.visor .marco img{display:block;margin:auto;height:auto;max-width:none;flex:none}`;
  document.head.append(css);

  const cab = document.querySelector(".top"), ir = document.createElement("a");
  ir.className = "ir-menu";
  ir.href = "#";
  ir.textContent = "☰ " + T[0];
  ir.addEventListener("click", e => { e.preventDefault(); scrollTo({top: 0}); });
  document.body.append(ir);
  new IntersectionObserver(([x]) => ir.classList.toggle("ver", !x.isIntersecting)).observe(cab);

  function abre(img) {
    const v = document.createElement("div");
    v.className = "visor";
    v.setAttribute("role", "dialog");
    v.setAttribute("aria-modal", "true");
    v.setAttribute("aria-label", img.alt);
    v.innerHTML = `<header><span>${T[3]}</span><button type="button">${T[2]}</button></header><div class="marco"><img alt=""></div>`;
    const g = v.querySelector("img"), m = v.querySelector(".marco"), antes = document.activeElement;
    g.src = img.currentSrc || img.src;
    g.alt = img.alt;
    let grande = true;
    const mide = () => { const w = m.clientWidth; g.style.width = (grande ? Math.max(w, Math.min(g.naturalWidth || w, Math.max(1100, w * 1.6))) : w) + "px"; };
    const quita = () => { v.remove(); document.body.style.overflow = ""; removeEventListener("popstate", quita); removeEventListener("resize", mide); removeEventListener("keydown", tecla); antes && antes.focus && antes.focus({preventScroll: true}); };
    const tecla = e => { if (e.key === "Escape") history.back(); };
    g.addEventListener("load", mide);
    g.addEventListener("click", () => { grande = !grande; mide(); });
    v.querySelector("button").addEventListener("click", () => history.back());     // asi el boton Atras del movil tambien la cierra
    history.pushState({visor: 1}, "");
    addEventListener("popstate", quita);
    addEventListener("resize", mide);
    addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden";
    document.body.append(v);
    mide();
    v.querySelector("button").focus({preventScroll: true});
  }
  document.querySelectorAll(".pantalla img, .foto img, .tema img, figure img, .juego img, .ov .vis img, img.radio").forEach(img => {
    if (img.closest(".marca") || img.classList.contains("cara") || /ovx?_(logo|record)/.test(img.src)) return;
    const caja = img.parentElement;
    img.addEventListener("click", () => { if (movil.matches) abre(img); });
    if (caja.classList.contains("se-amplia")) return;
    caja.classList.add("se-amplia");
    if (caja.querySelectorAll("img").length > 1 || caja.matches(".tema")) return;
    const e = document.createElement("span");
    e.className = "ampliar";
    e.textContent = "🔍 " + T[1];
    if (caja.querySelector("figcaption")) { e.style.top = "10px"; e.style.bottom = "auto"; }     // arriba: que no tape el pie de foto
    caja.append(e);
  });
})();
