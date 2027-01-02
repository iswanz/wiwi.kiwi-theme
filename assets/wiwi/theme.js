// wiwi.kiwi theme: the heading photo, the menu, videos, older posts, back to top, and walls of photos

// 1. Heading: a random photo, and a strip and icons in its colour. It stays the
// same while someone looks around. Reloading, or an hour away, brings a new one.
(() => {
  const head = document.querySelector('.head');
  if (!head) return;
  const root = document.documentElement;
  const hour = 60 * 60 * 1000;

  // Notes kept in the browser. Some browsers don't allow it, which is fine.
  const read = (key) => { try { return JSON.parse(localStorage[key]); } catch {} };
  const write = (key, value) => { try { localStorage[key] = JSON.stringify(value); } catch {} };

  const show = (pick, otherwise) => {
    const [file, post, wide, place] = pick;
    const original = /^https?:/.test(file) ? file : head.dataset.uploads + file;
    const copy = (width) => `https://cdn.micro.blog/photos/${width}x/${original}`;

    const photo = new Image();
    photo.className = 'shot';
    photo.alt = '';
    photo.style.objectPosition = `50% ${place}%`;
    photo.onload = () => {
      photo.classList.add('in');
      const see = head.querySelector('.see');
      see.href = '/' + post;
      see.hidden = false;
      write('wiwi-photo', { pick, seen: Date.now() });
    };
    photo.onerror = () => { photo.remove(); otherwise(); };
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

  const random = (list, tries = 3) => {
    if (!list?.length || !tries) return;
    const place = 38 + Math.random() * 20; // around the middle
    show([...list[Math.floor(Math.random() * list.length)], place], () => random(list, tries - 1));
  };

  const list = read('wiwi-photos');
  const last = read('wiwi-photo');
  const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  if (last?.pick && Date.now() - last.seen < hour && !reloaded) {
    head.classList.add('same'); // no fading in again
    show(last.pick, () => random(list));
  } else random(list);

  // The list is kept too, so a photo can start loading straight away. It is
  // checked for new photos once per visit.
  let checked = false;
  try { checked = sessionStorage['wiwi-photos']; } catch {}
  if (list && checked) return;
  fetch(head.dataset.photos).then((reply) => reply.ok ? reply.json() : []).then((fresh) => {
    if (!fresh.length) return;
    write('wiwi-photos', fresh);
    try { sessionStorage['wiwi-photos'] = 1; } catch {}
    if (!head.querySelector('.shot')) random(fresh);
  }).catch(() => {});
})();

// 2. Menu: close it when you click elsewhere, tab past it, press Escape or leave the page
(() => {
  const menu = document.querySelector('.menu');
  if (!menu) return;
  document.addEventListener('click', (event) => { if (!menu.contains(event.target)) menu.open = false; });
  menu.addEventListener('focusout', (event) => { if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false; });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  addEventListener('pagehide', () => { menu.open = false; }); // or Back would find it still open

  // Now and then its lines dip in turn, like typewriter keys, until someone opens it.
  // Then they keep still for the rest of the visit, which ends after an hour away.
  const opened = () => { try { return Date.now() - localStorage['wiwi-menu'] < 60 * 60 * 1000; } catch {} };
  const remember = () => { try { localStorage['wiwi-menu'] = Date.now(); } catch {} };
  if (opened()) return remember();
  const strike = () => {
    if (opened() || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    menu.querySelectorAll('summary path').forEach((line, i) => line.animate?.(
      { transform: ['none', 'translateY(3px)', 'translateY(-1px)', 'none'] },
      { duration: 360, delay: i * 160, easing: 'ease-out' }));
  };
  const first = setTimeout(strike, 2000);
  const again = setInterval(strike, 20000);
  menu.addEventListener('toggle', () => {
    clearTimeout(first);
    clearInterval(again);
    remember();
  }, { once: true });
})();

// 3. Videos: most browsers can play these by themselves. Fetch a player only
// for one that can't, and only when a video is nearly on screen.
const playVideos = (() => {
  let player;
  const start = (video) => {
    const file = video.getAttribute('src') || video.querySelector('source')?.getAttribute('src');
    player ||= new Promise((done, failed) => {
      const script = document.createElement('script');
      // This exact version only: the browser refuses a file that doesn't match its fingerprint
      script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.7.5/dist/hls.min.js';
      script.integrity = 'sha384-OYXwUsBNRex9vwWB4Qxhv5BJQXmysScivKT6Q/AC3xiCOcczxtUcVMrTZ4DbM7M2';
      script.crossOrigin = 'anonymous';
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

// 5. Back to top: shows when someone two screens down starts to scroll back up
(() => {
  const top = document.querySelector('.to-top');
  if (!top) return;
  let was = scrollY;
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - was) < 8) return;
    top.hidden = scrollY > was || scrollY < innerHeight * 2;
    was = scrollY;
  }, { passive: true });
  top.addEventListener('click', () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });
})();

// 6. Walls of photos: load them six at a time, a screen before they are needed.
// Micro.blog makes each small copy when it is first asked for. Asked for 70 at
// once, it makes most of them wait ten seconds or more. Until then, and without
// this script, each one is a link with the photo's description.
(() => {
  const queue = [];
  let loading = 0;
  const next = () => {
    while (loading < 6 && queue.length) {
      const photo = queue.shift();
      const done = () => { loading--; next(); };
      photo.onload = done;
      photo.onerror = () => {
        if (!photo.tried) queue.push(photo); // one more go, after the others
        photo.tried = true;
        done();
      };
      loading++;
      photo.src = photo.parentElement.dataset.small;
    }
  };
  const near = new IntersectionObserver((seen) => {
    seen.filter(({ isIntersecting }) => isIntersecting).forEach(({ target }) => {
      near.unobserve(target);
      queue.push(target);
    });
    next();
  }, { rootMargin: '100% 0px' });
  document.querySelectorAll('.wall a').forEach((link) => {
    const photo = new Image();
    photo.alt = link.textContent;
    link.replaceChildren(photo);
    near.observe(photo);
  });
})();
