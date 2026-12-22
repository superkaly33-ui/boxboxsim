/* Guirnalda de luces de Navidad: cuelga de la barra de arriba y del pie. Mismas fechas que la nieve
   (1 de diciembre al 7 de enero). Para verla fuera de fechas: ?nieve=1. Para quitarla: borra <script src="luces.js">. */
(() => {
  const hoy = new Date(), mes = hoy.getMonth(), dia = hoy.getDate();
  if (!(mes === 11 || (mes === 0 && dia <= 7) || /[?&]nieve=1/.test(location.search))) return;
  const COL = [["#ff3b4e", "#ffc2c7"], ["#ffc93c", "#fff1c4"], ["#2fe08a", "#c9ffe3"], ["#3fa9ff", "#d3ebff"], ["#ff5fd2", "#ffd9f4"]];
  const css = document.createElement("style");
  css.textContent = ".luces{position:absolute;left:0;right:0;top:100%;height:40px;pointer-events:none;overflow:hidden;line-height:0}" +
    ".luces.dentro{top:0}.notas{padding-top:48px}footer{padding-top:62px}.luces svg{display:block;width:100%;height:100%}" +
    ".luces .on{animation:luz 2.8s ease-in-out infinite}.luces .b{animation-delay:-.95s}.luces .c{animation-delay:-1.9s}" +
    "@keyframes luz{0%,45%,100%{opacity:1}72%{opacity:.08}}" +
    "@media (prefers-reduced-motion:reduce){.luces .on{animation:none}}";                 // quien pide menos movimiento: luces fijas
  document.head.append(css);
  const n = x => x.toFixed(1);

  function dibujo(w, id) {
    const tramos = Math.max(2, Math.round(w / 150)), t = w / tramos, por = 4;
    let cable = "M0 2", base = "", k = 0;
    const g = ["", "", ""];
    for (let i = 0; i < tramos; i++) {
      const x0 = i * t, cae = 24 + (i % 2) * 5;                                            // cada tramo cuelga un poco distinto
      cable += `Q${n(x0 + t / 2)} ${cae} ${n(x0 + t)} 2`;
      for (let j = 0; j < por; j++, k++) {
        const u = (j + .5) / por, x = x0 + t * u, y = 2 * (1 - u) ** 2 + 2 * u * (1 - u) * cae + 2 * u * u;
        const c = k % COL.length, giro = n((u - .5) * -26), pos = `transform="translate(${n(x)} ${n(y)}) rotate(${giro})"`;
        base += `<g ${pos}><path d="M0 4C-5 7-5.2 13 0 18C5.2 13 5 7 0 4Z" fill="${COL[c][0]}" opacity=".32"/><rect x="-2.6" y="-1" width="5.2" height="5.6" rx="1.2" fill="#1f5a3c"/></g>`;
        g[k % 3] += `<g ${pos}><circle cy="11" r="17" fill="url(#${id}${c})"/><path d="M0 4C-5 7-5.2 13 0 18C5.2 13 5 7 0 4Z" fill="${COL[c][0]}"/><ellipse cx="-1.2" cy="10" rx="1.5" ry="3" fill="${COL[c][1]}"/></g>`;
      }
    }
    const halos = COL.map((c, i) => `<radialGradient id="${id}${i}"><stop stop-color="${c[0]}" stop-opacity=".6"/><stop offset="1" stop-color="${c[0]}" stop-opacity="0"/></radialGradient>`).join("");
    return `<svg aria-hidden="true"><defs>${halos}</defs><path d="${cable}" fill="none" stroke="#2c7a52" stroke-width="2"/>${base}` +
      `<g class="on">${g[0]}</g><g class="on b">${g[1]}</g><g class="on c">${g[2]}</g></svg>`;
  }

  [[document.querySelector(".top"), ""], [document.querySelector("footer"), " dentro"]].forEach(([el, clase], i) => {
    if (!el) return;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    const capa = document.createElement("div");
    capa.className = "luces" + clase;
    el.append(capa);
    let antes = 0;
    const pinta = () => { const w = Math.round(el.clientWidth); if (w > 20 && w !== antes) { antes = w; capa.innerHTML = dibujo(w, "luz" + i + "_"); } };
    pinta();
    if (window.ResizeObserver) new ResizeObserver(pinta).observe(el);
  });
})();
