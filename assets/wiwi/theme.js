// wiwi.kiwi theme: the heading photo, the menu, older posts, and videos

// 1. Heading: a random photo, and a strip and icons in its colour
(() => {
  const head = document.querySelector('.head');
  if (!head) return;
  const root = document.documentElement;
  const remembered = 'wiwi-photos';

  const show = (list, tries = 3) => {
    if (!list.length) return;
    const [file, post, wide] = list[Math.floor(Math.random() * list.length)];
    const original = /^https?:/.test(file) ? file : head.dataset.uploads + file;
    const copy = (width) => `https://cdn.micro.blog/photos/${width}x/${original}`;

    const photo = new Image();
    photo.className = 'shot';
    photo.alt = '';
    photo.style.objectPosition = `50% ${38 + Math.random() * 20}%`; // around the middle
    photo.onload = () => {
      photo.classList.add('in');
      const see = head.querySelector('.see');
      see.href = '/' + post;
      see.hidden = false;
    };
    photo.onerror = () => { photo.remove(); if (tries > 1) show(list, tries - 1); };
    photo.src = copy(innerWidth <= 760 ? 600 : wide ? 1024 : 768);
    head.prepend(photo);

    // The same photo shrunk to one pixel is its average colour
    const pixel = new Image();
    pixel.onload = () => {
      root.style.setProperty('--px', `url("${pixel.src}")`);
      root.classList.add('lit');
    };
    pixel.src = copy(1);
  };

  // The list is kept in the browser, so the photo can start loading straight
  // away. It is checked for new photos once per visit.
  let list;
  try { list = JSON.parse(localStorage[remembered]); } catch {}
  if (list) show(list);
  let checked = false;
  try { checked = sessionStorage[remembered]; } catch {}
  if (list && checked) return;
  fetch(head.dataset.photos).then((reply) => reply.ok ? reply.json() : []).then((fresh) => {
    if (!fresh.length) return;
    try { localStorage[remembered] = JSON.stringify(fresh); sessionStorage[remembered] = 1; } catch {}
    if (!list) show(fresh);
  }).catch(() => {});
})();

// 2. Menu: close it when you click elsewhere, tab past it or press Escape
(() => {
  const menu = document.querySelector('.menu');
  if (!menu) return;
  document.addEventListener('click', (event) => { if (!menu.contains(event.target)) menu.open = false; });
  menu.addEventListener('focusout', (event) => { if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false; });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();

// 3. Videos: most browsers can play these by themselves. Fetch a player only
// for one that can't, and only when a video is nearly on screen.
const playVideos = (() => {
  let player;
  const start = (video) => {
    const file = video.getAttribute('src') || video.querySelector('source')?.getAttribute('src');
    player ||= new Promise((done, failed) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js';
      script.onload = done;
      script.onerror = failed;
      document.head.append(script);
    });
    player.then(() => {
      if (!window.Hls?.isSupported()) return;
      const stream = new Hls({ autoStartLoad: false });
      stream.loadSource(file);
      stream.attachMedia(video);
      video.addEventListener('play', () => stream.startLoad(), { once: true });
    }).catch(() => {});
  };
  const watch = new IntersectionObserver((seen) => seen.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    watch.unobserve(target);
    start(target);
  }), { rootMargin: '50% 0px' });
  return (within) => within.querySelectorAll('video').forEach((video) => {
    const file = video.getAttribute('src') || video.querySelector('source')?.getAttribute('src') || '';
    if (file.includes('.m3u8') && !video.canPlayType('application/vnd.apple.mpegurl')) watch.observe(video);
  });
})();
playVideos(document);

// 4. Older posts: fetch the next page when the reader is a screen from the end.
// Without this script, or if a page fails, the "Older posts" link still works.
(() => {
  const pager = document.querySelector('.pager');
  const older = () => pager.querySelector('.older');
  if (!pager || !older()) return;
  const posts = () => [...document.querySelectorAll('.posts > .post')];
  const key = 'place:' + location.pathname;
  let pages = 0;

  const more = async () => {
    const reply = await fetch(older().href).catch(() => ({}));
    if (!reply.ok) return false;
    const page = new DOMParser().parseFromString(await reply.text(), 'text/html');
    // skip any already here: a post published while you read moves the rest along
    const link = (post) => post.querySelector('.date').pathname;
    const here = new Set(posts().map(link));
    const added = [...page.querySelectorAll('.posts > .post')].filter((post) => !here.has(link(post)));
    pager.before(...added);
    // scripts in posts, such as Bluesky's, only run if they are made again
    added.forEach((post) => post.querySelectorAll('script').forEach((old) => {
      const script = document.createElement('script');
      for (const { name, value } of old.attributes) script.setAttribute(name, value);
      script.text = old.text;
      old.replaceWith(script);
    }));
    const next = page.querySelector('.pager .older');
    if (next) older().href = next.getAttribute('href'); else older().remove();
    pages++;
    added.forEach(playVideos);
    return true;
  };

  const watch = new IntersectionObserver(async ([end]) => {
    if (!end.isIntersecting) return;
    watch.disconnect();
    if (await more() && older()) watch.observe(pager);
  }, { rootMargin: '100% 0px' });

  // Remember the place, so Back returns to the same post
  addEventListener('pagehide', () => {
    const at = posts().findIndex((post) => post.getBoundingClientRect().bottom > 0);
    try { sessionStorage[key] = JSON.stringify([pages, at, posts()[at].getBoundingClientRect().top]); } catch {}
  });

  (async () => {
    let place;
    try { place = JSON.parse(sessionStorage[key]); } catch {}
    if (place && performance.getEntriesByType('navigation')[0]?.type === 'back_forward') {
      while (pages < place[0] && older() && await more());
      const post = posts()[place[1]];
      if (post) {
        const put = () => scrollBy({ top: post.getBoundingClientRect().top - place[2], behavior: 'instant' });
        put();
        // some older pictures have no size set, so put it right again once they are in, unless the reader has moved on
        const at = scrollY;
        Promise.all([...post.querySelectorAll('img')].map((img) => { img.loading = 'eager'; return img.decode().catch(() => {}); })).then(() => { if (scrollY === at) put(); });
      }
    }
    if (older()) watch.observe(pager);
  })();
})();
