// Draft editorial interactions. The original links remain fully functional.
(() => {
  const add = (query, className) => document.querySelectorAll(query).forEach(el => el.classList.add(className));
  add('.frontpage-links .press-link, .frontpage-feature-copy > .press-link, .slow-jump, .slow-agency-cta > a', 'editorial-circle');
  // The path deliberately never closes with Z: the pen passes its starting point
  // and lifts a little later, like a quick handwritten circle.
  const svgNS = 'http://www.w3.org/2000/svg';
  document.querySelectorAll('.editorial-circle').forEach(link => {
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'editorial-ink-loop');
    svg.setAttribute('viewBox', '0 0 200 70');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('pathLength', '1');
    path.setAttribute('d', 'M 35 9 C 50 4 64 2 82 3 C 99 1 117 4 135 4 C 158 5 177 12 188 20 C 198 27 199 35 193 44 C 188 54 169 58 152 62 C 132 67 112 66 96 68 C 77 66 58 68 39 62 C 20 58 8 48 5 39 C 1 31 9 23 16 18 C 25 12 39 7 51 6');
    svg.append(path);
    link.append(svg);
  });
  document.querySelectorAll('.editorial-note').forEach(note => {
    note.hidden = !note.querySelector('p')?.textContent.trim();
  });
  add('.paper-nav a, .site-nav a', 'editorial-bracket');
  add('.paper-section-heading, #dirk-partnership .classified-meta, #art-of-slowing-down .classified-meta', 'editorial-star-target');
  add('.pats-metrics-grid strong, .slow-metrics-grid strong', 'editorial-highlight');

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const targets = [...document.querySelectorAll('.editorial-highlight, .editorial-star-target, .editorial-note')];
  let current = null;
  let pointer = null;
  let frame = 0;
  const update = () => {
    frame = 0;
    let next = null;
    let nearest = 36;
    if (pointer) {
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        const dx = Math.max(rect.left - pointer.x, pointer.x - rect.right, 0);
        const dy = Math.max(rect.top - pointer.y, pointer.y - rect.bottom, 0);
        const distance = Math.hypot(dx, dy);
        if (rect.width && rect.height && distance < nearest) {
          nearest = distance;
          next = el;
        }
      }
    }
    if (current !== next) {
      current?.classList.remove('is-near');
      next?.classList.add('is-near');
      current = next;
    }
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    pointer = { x: event.clientX, y: event.clientY };
    queue();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { pointer = null; queue(); });
  window.addEventListener('blur', () => { pointer = null; queue(); });
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
})();
