document.documentElement.classList.add('js');

const menu = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
});

// Load the YouTube player only when someone asks for it.
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[data-video]');
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const frame = document.createElement('iframe');
  frame.className = 'video';
  frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1`;
  frame.title = link.querySelector('.video-title').textContent;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  link.replaceWith(frame);
  frame.focus();
});

const form = document.querySelector('form.search');
if (form) {
  const input = form.elements.q;
  const list = document.getElementById('search-results');
  const status = document.getElementById('search-status');
  const add = (parent, tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    parent.append(el);
    return el;
  };
  let index;
  const load = () => (index ??= fetch(form.dataset.index).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }));

  const run = async () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let pages;
    try {
      pages = await load();
    } catch {
      index = undefined;
      status.textContent = 'Search could not load. Check your connection and try again.';
      return;
    }
    const hits = !words.length ? [] : pages.map((p) => {
      const title = p.t.toLowerCase();
      const text = p.c.toLowerCase();
      let score = 0;
      for (const w of words) {
        if (title.includes(w)) score += 10;
        else if (text.includes(w)) score += 1;
        else return null;
      }
      return { p, score, at: Math.max(0, text.indexOf(words[0]) - 60) };
    }).filter(Boolean).sort((a, b) => b.score - a.score);

    list.replaceChildren();
    for (const { p, at } of hits.slice(0, 30)) {
      const a = add(add(list, 'li'), 'a');
      a.href = p.u;
      if (p.d) add(a, 'p', p.d, 'meta');
      add(a, 'h2', p.t).style.fontSize = '1.2rem';
      add(a, 'p', `${at ? '…' : ''}${p.c.slice(at, at + 180)}…`);
    }
    status.textContent = !words.length ? '' : hits.length === 0
      ? `Nothing matches “${input.value}”. Try fewer or shorter words.`
      : `${hits.length} result${hits.length === 1 ? '' : 's'}`;
  };
  input.value = new URLSearchParams(location.search).get('q') ?? '';
  input.addEventListener('input', run);
  form.addEventListener('submit', (e) => { e.preventDefault(); run(); });
  if (input.value) run();
}
