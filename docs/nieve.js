/* Nieve navideña encima de los botones y recuadros. Sale sola del 1 de diciembre al 7 de enero (hora del visitante) y luego
   desaparece sin tocar nada. Para verla fuera de fechas: añade ?nieve=1 a la dirección. Para quitarla: borra la línea
   <script src="nieve.js"> de las páginas. */
(() => {
  const hoy = new Date(), mes = hoy.getMonth(), dia = hoy.getDate();
  if (!(mes === 11 || (mes === 0 && dia <= 7) || /[?&]nieve=1/.test(location.search))) return;
  const css = document.createElement("style");
  css.textContent = ".con-nieve{position:relative}" +
    ".nieve{position:absolute;left:-4px;right:-4px;pointer-events:none;z-index:2;line-height:0;filter:drop-shadow(0 2px 2px rgba(0,10,40,.35))}" +
    ".nieve svg,.btn .nieve svg{display:block;width:100%;height:100%;overflow:visible}";
  document.head.append(css);

  /* azar fijo por elemento: cada montoncito es distinto, pero no cambia al recargar ni al girar el móvil */
  const azar = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) + 0x6D2B79F5 | 0) >>> 0) / 4294967296;

  function dibujo(w, g, r) {                                   // w: ancho, g: grosor de la nieve, r: azar
    const n = x => x.toFixed(1), base = g * .62;
    let d = `M0 ${n(base)}Q${n(-g * .1)} ${n(g * .16)} ${n(g * .8)} ${n(g * .14)}`, x = g * .8;
    while (x < w - g * 2.2) {                                  // por arriba: montones suaves
      const a = Math.min(w - g * .8 - x, g * (2.2 + r() * 3.4));
      d += `Q${n(x + a / 2)} ${n(g * (-.22 + r() * .3))} ${n(x + a)} ${n(g * .14)}`;
      x += a;
    }
    d += `L${n(w - g * .8)} ${n(g * .14)}Q${n(w + g * .1)} ${n(g * .16)} ${n(w)} ${n(base)}`;
    x = w;
    while (x > .5) {                                           // por abajo: goterones de distinto largo
      let a = g * (.55 + r() * .95);
      if (x - a < g * .5) a = x;
      const cae = base + g * (r() < .28 ? .75 + r() * .55 : .22 + r() * .35);
      d += `C${n(x - a * .08)} ${n(cae)} ${n(x - a * .92)} ${n(cae)} ${n(x - a)} ${n(x - a < 1 ? base : g * (.5 + r() * .16))}`;
      x -= a;
    }
    return `<svg aria-hidden="true"><path d="${d}Z" fill="#b5cdec" transform="translate(0 ${n(g * .1)})"/><path d="${d}Z" fill="#fff"/></svg>`;
  }

  const poner = (el, i) => {
    const boton = el.matches(".btn,.lang,button"), g = boton ? 11 : 17;
    el.classList.add("con-nieve");
    const capa = document.createElement("i");
    capa.className = "nieve";
    capa.style.top = -g * .45 + "px";
    capa.style.height = g + "px";
    el.prepend(capa);
    let antes = 0;
    const pinta = () => {
      const w = Math.round(capa.getBoundingClientRect().width);
      if (w < 20 || w === antes) return;
      antes = w;
      capa.innerHTML = dibujo(w, g, azar(i * 7919 + 17));
    };
    pinta();
    if (window.ResizeObserver) new ResizeObserver(pinta).observe(el);
  };
  document.querySelectorAll(".btn,.lang,.flechas button,.notas .caja,.f,.ov,.hud,.juego,.pasos li").forEach(poner);
})();
