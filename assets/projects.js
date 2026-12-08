/* DDTile shared projects gallery.
 * Renders into:
 *   [data-pcats]  — clickable category cards ("what we do"), each opens a project window
 *   [data-pgal]   — filterable photo gallery with "show more"
 *   [data-open-cat="id"] — any element that should open a category window
 *   select[data-cat-select] — gets one <option> per category (project type)
 * Styling comes from assets/projects.css + CSS variables set by each page.
 */
(function () {
  const IMG = 'assets/img/';
  const CATS = [
    { id: 'bathrooms', title: 'Bathroom remodels', short: 'Full remodels from demolition to the last grout line.',
      blurb: 'Complete bathroom remodels: demolition, space functional conversion, new tile on floors, walls and wainscoting — finished with care for every detail.',
      cover: 'IMG-20230910-WA0014.jpg',
      photos: ['IMG-20230910-WA0014.jpg','IMG-20231219-WA0018-1.jpg','IMG-20231219-WA0020.jpg','IMG-20231219-WA0022.jpg','IMG-20231219-WA0019.jpg','IMG-20231219-WA0024.jpg','IMG-20231219-WA0027.jpg','IMG-20251215-WA0011-Copy-scaled.jpg','Justin-1.jpg','IMG-20260103-WA0020.jpg','IMG-20230910-WA0004.jpg'] },
    { id: 'showers', title: 'Walk-in showers', short: 'Glass, stone and large-format tile showers.',
      blurb: 'Walk-in and steam showers, including replacing an old tub with a walk-in shower stall. Large-format porcelain, natural stone and mosaic floors.',
      cover: 'IMG-20231219-WA0017.jpg',
      photos: ['IMG-20231219-WA0017.jpg','IMG-20240215-WA0002.jpg','IMG-20250728-WA0001-Copy-scaled.jpg','IMG-20231219-WA0026.jpg','IMG-20230910-WA0002.jpg','IMG-20230910-WA0008.jpg','IMG-20230910-WA0013.jpg','IMG-20230910-WA0015.jpg','IMG-20231219-WA0009.jpg','IMG-20231219-WA0011.jpg','IMG-20231219-WA0023.jpg','IMG-20231222-WA0004.jpg','IMG-20240215-WA0003.jpg','IMG-20260103-WA0016-Copy.jpg','IMG-20260103-WA0018.jpg','IMG-20260103-WA0019.jpg','IMG-20260103-WA0022.jpg','IMG-20260103-WA0023-Copy.jpg','IMG-20260103-WA0025.jpg','Justin-3.jpg','Justin-4.jpg','Swiss-school-1-scaled.jpg','IMG-20230910-WA0007.jpg','IMG-20231219-WA0003.jpg'] },
    { id: 'curbless', title: 'Curbless showers & shower floors', short: 'Barrier-free entries, linear drains, pebble and mosaic pans.',
      blurb: 'Curbless, barrier-free showers with linear drains, and custom shower floors in pebble, hex and mosaic tile — sloped precisely so water goes where it should.',
      cover: 'IMG-20230918-WA0002.jpg',
      photos: ['IMG-20230918-WA0002.jpg','IMG-20240126-WA0000.jpg','IMG-20231219-WA0002.jpg','IMG-20260103-WA0008-Copy.jpg','IMG-20231026-WA0009.jpg','IMG-20231219-WA0013.jpg','IMG-20260103-WA0012-Copy.jpg'] },
    { id: 'details', title: 'Niches, benches & shelves', short: 'The built-in details that make a shower work.',
      blurb: 'Recessed niches, built-in benches, corner shelves and stone inlays — planned with the tile layout so every cut lines up.',
      cover: 'IMG-20260103-WA0004-Copy.jpg',
      photos: ['IMG-20260103-WA0004-Copy.jpg','IMG-20231219-WA0005.jpg','IMG-20260103-WA0010-Copy.jpg','IMG-20230910-WA0006.jpg','IMG-20230910-WA0010.jpg','IMG-20230910-WA0011.jpg','IMG-20240215-WA0004.jpg','IMG-20231219-WA0006.jpg'] },
    { id: 'tubs', title: 'Tub surrounds', short: 'Clean, waterproof surrounds for soaking and alcove tubs.',
      blurb: 'Tile tub surrounds and tub decks for alcove and drop-in tubs — waterproofed properly and finished with clean, straight lines.',
      cover: 'IMG-20231219-WA0021.jpg',
      photos: ['IMG-20231219-WA0021.jpg','IMG-20260103-WA0006-Copy.jpg','IMG-20260103-WA0021.jpg','IMG-20230910-WA0001.jpg','IMG-20240215-WA0005.jpg'] },
    { id: 'floors', title: 'Floors', short: 'Porcelain, stone, wood-look and heated floors.',
      blurb: 'Floors for entries, kitchens, halls and baths — porcelain, natural stone, wood-look plank and patterned hex, including heated floors.',
      cover: 'IMG-20260103-WA0015-Copy.jpg',
      photos: ['IMG-20260103-WA0015-Copy.jpg','IMG-20260103-WA0017-Copy.jpg','Justin-2.jpg','IMG-20231026-WA0005.jpg'] },
    { id: 'fireplaces', title: 'Fireplaces', short: 'Surrounds, hearths and stove walls.',
      blurb: 'Fireplace surrounds, hearths and wood-stove walls in stone and textured tile — the centerpiece of a mountain home.',
      cover: 'IMG-20231219-WA0029.jpg',
      photos: ['IMG-20231219-WA0029.jpg','IMG-20231219-WA0030.jpg','IMG-20231126-WA0002.jpg','IMG-20231222-WA0005.jpg'] },
    { id: 'feature', title: 'Kitchens & feature walls', short: 'Backsplashes and one-of-a-kind walls.',
      blurb: 'Kitchen backsplashes, accent walls and custom inlays — from glass tile to a hand-placed mountain scene.',
      cover: 'Screenshot_20260106_204054_Gallery.jpg',
      photos: ['Screenshot_20260106_204054_Gallery.jpg','IMG-20240215-WA0000.jpg','IMG-20231219-WA0020.jpg'] }
  ];
  const byId = Object.fromEntries(CATS.map(c => [c.id, c]));
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const plural = n => n + (n === 1 ? ' photo' : ' photos');

  /* ---------- category cards ---------- */
  document.querySelectorAll('[data-pcats]').forEach(root => {
    root.classList.add('pcats');
    root.innerHTML = CATS.map((c, i) => `
      <button type="button" class="pcat" data-open-cat="${c.id}" aria-label="Open ${esc(c.title)} projects">
        <span class="pcat-img"><img src="${IMG + c.cover}" alt="" loading="lazy"></span>
        <span class="pcat-body">
          <span class="pcat-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="pcat-title">${esc(c.title)}</span>
          <span class="pcat-short">${esc(c.short)}</span>
          <span class="pcat-more">${plural(c.photos.length)} <span aria-hidden="true">→</span></span>
        </span>
      </button>`).join('');
  });

  /* ---------- filterable gallery ---------- */
  const all = [];
  CATS.forEach(c => c.photos.forEach(p => { if (!all.some(a => a.src === p)) all.push({ src: p, cat: c.id }); }));
  document.querySelectorAll('[data-pgal]').forEach(root => {
    const step = +(root.dataset.pgal || 12);
    let filter = 'all', shown = step;
    root.classList.add('pgal');
    root.innerHTML = `
      <div class="ptabs" role="tablist">
        <button type="button" class="ptab on" data-f="all">All <sup>${all.length}</sup></button>
        ${CATS.map(c => `<button type="button" class="ptab" data-f="${c.id}">${esc(c.title)} <sup>${c.photos.length}</sup></button>`).join('')}
      </div>
      <div class="pgrid"></div>
      <div class="pgal-foot"><button type="button" class="pbtn pbtn-line pmore">Show more photos</button></div>`;
    const grid = root.querySelector('.pgrid'), more = root.querySelector('.pmore');
    const list = () => filter === 'all' ? all.map(a => a.src) : byId[filter].photos;
    const render = () => {
      const l = list();
      grid.innerHTML = l.slice(0, shown).map((src, i) =>
        `<button type="button" class="pph" data-i="${i}" aria-label="Open photo ${i + 1}"><img src="${IMG + src}" alt="" loading="lazy"></button>`).join('');
      more.hidden = shown >= l.length;
      more.textContent = `Show more photos (${l.length - shown})`;
    };
    root.querySelector('.ptabs').addEventListener('click', e => {
      const b = e.target.closest('.ptab'); if (!b) return;
      root.querySelectorAll('.ptab').forEach(t => t.classList.toggle('on', t === b));
      filter = b.dataset.f; shown = step; render();
    });
    more.addEventListener('click', () => { shown += step; render(); });
    grid.addEventListener('click', e => {
      const b = e.target.closest('.pph'); if (b) lightbox(list(), +b.dataset.i);
    });
    render();
  });

  /* ---------- project window ---------- */
  const modal = document.createElement('dialog');
  modal.className = 'pmodal';
  document.body.appendChild(modal);
  let current = null;
  function openCat(id) {
    const c = byId[id]; if (!c) return;
    current = c;
    modal.innerHTML = `
      <div class="pm-head">
        <div>
          <span class="pm-kicker">Previous projects · ${plural(c.photos.length)}</span>
          <h3 class="pm-title">${esc(c.title)}</h3>
        </div>
        <button type="button" class="pm-x" aria-label="Close">✕</button>
      </div>
      <p class="pm-blurb">${esc(c.blurb)}</p>
      <div class="pm-grid">${c.photos.map((p, i) => `<button type="button" class="pph" data-i="${i}" aria-label="Open photo ${i + 1}"><img src="${IMG + p}" alt="" loading="lazy"></button>`).join('')}</div>
      <div class="pm-foot">
        <span>Planning something similar?</span>
        <button type="button" class="pbtn pbtn-fill pm-quote">Get a quote for ${esc(c.title.toLowerCase())}</button>
      </div>`;
    modal.showModal();
    modal.scrollTop = 0;
    document.documentElement.classList.add('p-lock');
  }
  modal.addEventListener('close', () => document.documentElement.classList.remove('p-lock'));
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('.pm-x')) return modal.close();
    const ph = e.target.closest('.pph');
    if (ph) return lightbox(current.photos, +ph.dataset.i);
    if (e.target.closest('.pm-quote')) {
      modal.close();
      document.querySelectorAll('select[data-cat-select]').forEach(s => { s.value = current.id; });
      const form = document.querySelector('[data-quote-form]') || document.querySelector('form');
      if (form) {
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => form.querySelector('input')?.focus({ preventScroll: true }), 600);
      }
    }
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open-cat]');
    if (t && !modal.contains(t)) { e.preventDefault(); openCat(t.dataset.openCat); }
  });

  /* ---------- lightbox ---------- */
  const lb = document.createElement('dialog');
  lb.className = 'plb';
  lb.innerHTML = `
    <button type="button" class="plb-x" aria-label="Close">✕</button>
    <button type="button" class="plb-nav plb-prev" aria-label="Previous photo">‹</button>
    <img alt="">
    <button type="button" class="plb-nav plb-next" aria-label="Next photo">›</button>
    <span class="plb-count"></span>`;
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img'), lbCount = lb.querySelector('.plb-count');
  let lbList = [], lbI = 0;
  const show = i => {
    lbI = (i + lbList.length) % lbList.length;
    lbImg.src = IMG + lbList[lbI];
    lbCount.textContent = `${lbI + 1} / ${lbList.length}`;
  };
  function lightbox(list, i) { lbList = list; show(i); lb.showModal(); document.documentElement.classList.add('p-lock'); }
  lb.addEventListener('close', () => { if (!modal.open) document.documentElement.classList.remove('p-lock'); });
  lb.addEventListener('click', e => {
    if (e.target.closest('.plb-prev')) return show(lbI - 1);
    if (e.target.closest('.plb-next')) return show(lbI + 1);
    if (e.target === lb || e.target.closest('.plb-x')) lb.close();
  });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(lbI - 1);
    if (e.key === 'ArrowRight') show(lbI + 1);
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(lbI + (dx < 0 ? 1 : -1));
  });

  /* ---------- project type selects ---------- */
  document.querySelectorAll('select[data-cat-select]').forEach(s => {
    s.insertAdjacentHTML('beforeend', CATS.map(c => `<option value="${c.id}">${esc(c.title)}</option>`).join('') + '<option value="other">Something else</option>');
  });

  /* ---------- deep links: #project-showers opens that project ---------- */
  const fromHash = () => { const m = location.hash.match(/^#project-([\w-]+)/); if (m) openCat(m[1]); };
  addEventListener('hashchange', fromHash);
  fromHash();

  /* ---------- demo submit (no backend yet) ---------- */
  document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const b = f.querySelector('button[type=submit], button:not([type])');
    if (b) { b.textContent = 'Thank you — we’ll be in touch!'; b.disabled = true; }
  }));
})();
