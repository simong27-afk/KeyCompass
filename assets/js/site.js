/* KeyCompass - site behaviour.
   Three jobs: the load sequence, the scroll reveals, and the custody plan. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- year -------------------------------------------------------------- */
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* --- load sequence ----------------------------------------------------- */
  function start() { document.body.classList.add('is-ready'); }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
    setTimeout(start, 900); // never wait on a slow font
  } else {
    start();
  }

  /* Safari restores the previous scroll position on reload, and when a
     backgrounded tab is reopened - which lands you mid-page on what feels like
     a fresh visit. Take that over: a bare URL starts at the top, and a URL
     carrying a hash goes to its section because that is what it asked for. */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* --- sticky header ----------------------------------------------------- */
  var hdr = document.getElementById('hdr');
  if (hdr) {
    var stuck = false;
    var onScroll = function () {
      var next = window.scrollY > 8;
      if (next !== stuck) { stuck = next; hdr.classList.toggle('is-stuck', stuck); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --- scroll reveals ---------------------------------------------------- */
  var sections = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduced) {
    Array.prototype.forEach.call(sections, function (s) { s.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(sections, function (s) { io.observe(s); });
  }

  /* --- mobile menu --------------------------------------------------------- */
  /* Opening and closing are animated in CSS (.is-open / .is-closing); the panel
     only goes back to [hidden] once the close animation has finished. */
  var menuBtn = document.getElementById('menubtn');
  var menu = document.getElementById('menu');
  if (menuBtn && menu && hdr) {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var closeTimer = 0, hideTimer = 0, isOpen = false;

    /* Live London time. Ticks every frame (hundredths of a second) only while
       the menu is open; with reduced motion it shows whole seconds instead. */
    var timeEl = document.getElementById('menu-time');
    var tzEl = document.getElementById('menu-tz');
    var fmt = null;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit',
        minute: '2-digit', second: '2-digit', hour12: false, timeZoneName: 'short' });
    } catch (err) { fmt = null; }
    function tick() {
      if (!fmt || !timeEl) return;
      var d = new Date(), p = {};
      fmt.formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      var cs = still ? '' : '<span class="cs">.' + ('0' + Math.floor(d.getMilliseconds() / 10)).slice(-2) + '</span>';
      timeEl.innerHTML = p.hour + ':' + p.minute + '<span class="s">:' + p.second + '</span>' + cs;
      if (tzEl) tzEl.textContent = 'LDN \u00b7 ' + (p.timeZoneName === 'GMT+1' ? 'BST' : (p.timeZoneName || 'GMT'));
    }
    var clockTimer = 0;
    function loop() { if (!isOpen) return; tick(); requestAnimationFrame(loop); }
    function startClock() {
      tick();
      if (still) { clockTimer = setInterval(tick, 1000); } else { requestAnimationFrame(loop); }
    }
    function stopClock() { clearInterval(clockTimer); }

    function setMenu(open) {
      clearTimeout(closeTimer); clearTimeout(hideTimer);
      isOpen = open;
      menuBtn.setAttribute('aria-expanded', String(open));
      hdr.classList.toggle('is-open', open);
      if (open) {
        menu.classList.remove('is-closing');
        menu.hidden = false;
        void menu.offsetWidth;   /* commit the closed state so the wipe runs */
        menu.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        startClock();
        menu.focus();          /* the panel, not the first link - focusing a
                                  link made it look already selected */
      } else {
        /* Release the scroll lock straight away so a section jump can run
           while the panel animates out. */
        document.body.style.overflow = '';
        stopClock();
        if (still) { menu.classList.remove('is-open'); menu.hidden = true; return; }
        menu.classList.add('is-closing');
        closeTimer = setTimeout(function () {
          menu.classList.remove('is-open');
          hideTimer = setTimeout(function () {
            menu.classList.remove('is-closing');
            menu.hidden = true;
          }, 700);
        }, 250);
      }
    }
    menuBtn.addEventListener('click', function () {
      setMenu(!isOpen);
    });
    /* Close before the section scroll runs, so the scroll lock is already off. */
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) { setMenu(false); menuBtn.focus(); }
    });
    /* Rotating the phone to landscape can cross the breakpoint mid-menu. */
    window.addEventListener('resize', function () {
      if (isOpen && window.innerWidth >= 1040) setMenu(false);
    });
  }

  /* --- in-page navigation -------------------------------------------------- */
  /* Smooth scrolling travels through every section between here and the target,
     and the observer reveals each one in flight - so the section you asked for
     has finished animating before you arrive, while the one below it is caught
     half-drawn. Handle these jumps explicitly instead: show everything passed
     over without animating it, hold the target back, and reveal it on landing. */
  /* A section's box starts about 130px of padding above its first line of
     content, so scrolling to the box leaves the page looking like it stopped
     short. Aim at the content instead, clearing the sticky header. */
  function navScrollTop(el) {
    var hdr = document.getElementById('hdr');
    var h = hdr ? hdr.getBoundingClientRect().height : 0;
    var wrap = el.querySelector(':scope > .wrap');
    var anchor = (wrap && wrap.firstElementChild) ? wrap.firstElementChild : el;
    return Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - h - 20);
  }

  /* Reveal the target as it comes into view rather than once the scroll has
     fully stopped. The animation then overlaps the tail of the travel instead
     of starting after a dead pause. */
  function revealWhenNear(target, el) {
    var fired = false;
    function show() {
      if (fired) return;
      fired = true;
      target.classList.add('is-nav', 'is-in');
    }
    (function tick() {
      if (fired) return;
      var atEnd = window.innerHeight + window.scrollY >=
                  document.documentElement.scrollHeight - 2;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.7 || atEnd) return show();
      requestAnimationFrame(tick);
    }());
    setTimeout(show, 800);                    // safety net
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || a.hasAttribute('data-cal-link')) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;

    e.preventDefault();
    var target = el.matches('[data-reveal]') ? el : el.closest('[data-reveal]');

    Array.prototype.forEach.call(sections, function (s) {
      if (s !== target && s.offsetTop < el.offsetTop) {
        s.classList.add('no-anim', 'is-in');
        if (io) io.unobserve(s);
      }
    });

    if (target && !reduced) {
      var r = el.getBoundingClientRect();
      var alreadyThere = r.top < window.innerHeight * 0.6 && r.bottom > 0;
      if (!alreadyThere) {
        target.classList.remove('is-in', 'no-anim');
        if (io) io.unobserve(target);
        revealWhenNear(target, el);
      }
    }

    /* Deliberately not writing the hash to the URL. Doing so left whichever
       section you last clicked stuck in the address bar, so returning to the
       site from history reopened it partway down; it also cost a history entry
       per click, making Back walk backwards through sections instead of leaving.
       An inbound link that already carries a hash is still honoured below. */
    window.scrollTo({ top: navScrollTop(el), behavior: reduced ? 'auto' : 'smooth' });
  });

  /* Arriving on a link straight to a section: same problem, same treatment. */
  if (location.hash.length > 1) {
    var landed = document.getElementById(location.hash.slice(1));
    if (landed) {
      Array.prototype.forEach.call(sections, function (s) {
        if (s.offsetTop < landed.offsetTop) {
          s.classList.add('no-anim', 'is-in');
          if (io) io.unobserve(s);
        }
      });
      var settle = function () {
        window.scrollTo({ top: navScrollTop(landed), behavior: 'auto' });
      };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
      setTimeout(settle, 350);
    }
  }

  /* --- booking buttons ---------------------------------------------------- */
  /* Each booking button is a real link to the Cal.com page, so a blocked embed
     still gets the visitor to the calendar. The embed script only starts
     loading on the first touch, hover or focus, so on a phone the first tap
     used to arrive before Cal had wired up its own click handling: the link
     was stopped and nothing opened until a second tap. Open the modal through
     Cal's command queue instead, which works whether or not the script has
     finished loading, and stop Cal's own handler so it never opens twice.
     Only for a plain left click, so cmd-click still opens a new tab. */
  Array.prototype.forEach.call(document.querySelectorAll('[data-cal-link]'), function (el) {
    el.addEventListener('click', function (e) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var ns = el.getAttribute('data-cal-namespace') || 'intake';
      var api = window.Cal && window.Cal.ns && window.Cal.ns[ns];
      if (!api) return;               /* embed not booted: follow the link */
      e.preventDefault();
      e.stopImmediatePropagation();
      api('modal', { calLink: el.getAttribute('data-cal-link') });
    });
  });

  /* --- the custody plan -------------------------------------------------- */
  var plan = document.getElementById('plan');
  if (!plan) return;

  var CHANNELS = [
    {
      ref: 'Ch. 01 · Phishing',
      read: 'Signing what you did not mean to sign. Checks approvals, addresses, and on-device verification.'
    },
    {
      ref: 'Ch. 02 · Device',
      read: 'Where the wallet is sourced, updated and used. Checks firmware, authenticity, clean signing.'
    },
    {
      ref: 'Ch. 03 · Backup loss',
      read: 'One copy, one location, one point of failure. Checks redundancy, medium, geography, passphrase.'
    },
    {
      ref: 'Ch. 04 · Succession',
      read: 'Nobody else can get in, including those who should. Checks whether recovery is written and tested.'
    }
  ];

  var DEFAULT_REF = 'Rev A · N.T.S.';
  var DEFAULT_READ = 'Four ways a setup fails. A review checks all four. <span class="tblock__hint">Hover a channel.</span>';

  var chs = plan.querySelectorAll('.ch');
  var refEl = document.getElementById('plan-ref');
  var readEl = document.getElementById('plan-read');
  var pinned = -1;

  function paint(i) {
    Array.prototype.forEach.call(chs, function (c, n) {
      c.classList.toggle('is-on', n === i);
      c.setAttribute('aria-pressed', String(n === pinned));
    });
    if (i < 0) {
      refEl.textContent = DEFAULT_REF;
      readEl.innerHTML = DEFAULT_READ;
    } else {
      refEl.textContent = CHANNELS[i].ref;
      readEl.textContent = CHANNELS[i].read;
    }
  }

  Array.prototype.forEach.call(chs, function (ch, i) {
    ch.addEventListener('mouseenter', function () { paint(i); });
    ch.addEventListener('mouseleave', function () { paint(pinned); });
    ch.addEventListener('focus', function () { paint(i); });
    ch.addEventListener('blur', function () { paint(pinned); });
    ch.addEventListener('click', function () {
      pinned = pinned === i ? -1 : i;
      paint(pinned);
    });
    ch.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        pinned = pinned === i ? -1 : i;
        paint(pinned);
      }
    });
  });
}());

/* --- guide tabs ----------------------------------------------------------
   Guides mark up lists of parallel items (scams, devices) as <details>, which
   is a working accordion with no JavaScript. On wide screens this adds a row
   of tab buttons and shows one item at a time; on phones it stays an
   accordion. Every word stays in the HTML either way. */
(function () {
  'use strict';
  var groups = document.querySelectorAll('[data-tabs]');
  if (!groups.length) return;
  var wide = window.matchMedia('(min-width: 900px)');

  function setup(root, gi) {
    var items = [].slice.call(root.querySelectorAll(':scope > .tabs__item'));
    var list = document.createElement('div');
    list.className = 'tabs__list';
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', root.getAttribute('aria-label') || 'Options');
    var tabs = items.map(function (item, i) {
      var sum = item.querySelector('.tabs__sum');
      var title = item.querySelector('.tabs__h').textContent;
      var id = 'tg' + gi + '-' + i;
      item.querySelector('.tabs__body').id = id + '-panel';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tabs__tab';
      b.id = id + '-tab';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', id + '-panel');
      b.innerHTML = '<span class="tabs__num">' + sum.querySelector('.tabs__num').textContent +
                    '</span>';
      b.appendChild(document.createTextNode(title));
      list.appendChild(b);
      return b;
    });
    root.insertBefore(list, root.firstChild);

    function select(n, focus) {
      items.forEach(function (item, i) {
        var on = i === n;
        item.classList.toggle('is-active', on);
        if (on) item.open = true;
        tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
        tabs[i].tabIndex = on ? 0 : -1;
      });
      if (focus) tabs[n].focus();
    }
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); select(n, true); }
      });
    });

    function apply() {
      var on = wide.matches;
      root.classList.toggle('is-tabbed', on);
      items.forEach(function (item) {
        var body = item.querySelector('.tabs__body');
        if (on) { body.setAttribute('role', 'tabpanel'); }
        else { body.removeAttribute('role'); }
      });
      if (on) {
        var cur = items.findIndex(function (it) { return it.classList.contains('is-active'); });
        select(cur < 0 ? 0 : cur);
      }
    }
    apply();
    if (wide.addEventListener) wide.addEventListener('change', apply);
    else if (wide.addListener) wide.addListener(apply);
  }

  [].forEach.call(groups, setup);
})();
