(() => {
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const get = path => path.split(".").reduce((o, k) => o[k], S);
  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const icon = (id, cls) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    if (cls) svg.setAttribute("class", cls);
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `<use href="#${id}"/>`;
    return svg;
  };
  const lines = (el, arr) => arr.forEach(t => {
    const ln = make("span", "ln");
    ln.append(make("span", null, t));
    el.append(ln, document.createTextNode(" "));
  });
  const link = (a, { label, href }) => { a.textContent = label; a.href = href; return a; };

  /* ---- content from config.js ---- */
  $$("[data-text]").forEach(el => el.textContent = get(el.dataset.text));
  $$("[data-lines]").forEach(el => lines(el, get(el.dataset.lines)));
  $$("[data-btn]").forEach(el => {
    const b = get(el.dataset.btn);
    link(el, b);
    el.append(icon("arrow"));
  });

  $$(".hero__layer").forEach(layer => {
    const copy = make("div", "hero__copy");
    const light = !layer.classList.contains("hero__layer--light");
    if (light) copy.setAttribute("aria-hidden", "true");
    const h = make(light ? "div" : "h1", "display hero__title");
    lines(h, S.hero.title);
    const text = make("div", "hero__text");
    text.append(make("p", "serif", S.hero.lead), make("p", "body", S.hero.sub));
    copy.append(h, icon("arrow", "hero__arrow"), text);
    layer.append(copy);
  });
  // on phones the light layer is hidden, so keep one readable heading
  $(".hero__layer--bright .hero__copy").removeAttribute("aria-hidden");

  const slides = S.hero.slides.map((src, i) => {
    const img = make("img", i ? "" : "on");
    img.src = src; img.alt = "";
    $("#heroMedia").append(img);
    return img;
  });
  let slide = 0;
  setInterval(() => {
    if (document.hidden) return;
    slides[slide].classList.remove("on");
    slide = (slide + 1) % slides.length;
    slides[slide].classList.add("on");
  }, S.hero.seconds * 1000);

  const track = $("#partners");
  [...S.intro.partners, ...S.intro.partners].forEach(p => track.append(make("span", null, p)));

  $("#aboutImg").src = S.about.image;
  $("#menuImg").src = S.menu.image;

  const list = $("#routeList"), preview = $("#routePreview"), cards = $("#routeCards");
  S.routes.items.forEach((r, i) => {
    const row = make("div", "route");
    row.append(make("span", null, String(i + 1)), make("span", null, r.name), make("span", null, r.meta));
    list.append(row);
    const pic = make("img"); pic.src = r.image; pic.alt = r.name;
    preview.append(pic);
    const card = make("figure", "route-card");
    const cimg = pic.cloneNode();
    card.append(cimg, make("b", null, r.name), make("span", null, r.meta));
    cards.append(card);
  });
  const count = $("#routeCount"), n2 = n => String(n).padStart(2, "0");
  const setCount = i => count.textContent = `${n2(i + 1)} — ${n2(S.routes.items.length)}`;
  setCount(0);
  cards.addEventListener("scroll", () => {
    const step = cards.children[0].offsetWidth + 16;
    setCount(Math.min(S.routes.items.length - 1, Math.round(cards.scrollLeft / step)));
  }, { passive: true });
  // on phones the button sits under the carousel
  const rb = $(".routes .btn--black").cloneNode(true);
  const rbWrap = make("div", "routes__mbtn");
  rbWrap.append(rb);
  $(".routes__stick").append(rbWrap);

  S.stories.items.forEach(s => {
    const a = make("a", "story"); a.href = s.href;
    const fig = make("figure"), img = make("img");
    img.src = s.image; img.alt = ""; fig.append(img);
    a.append(fig, make("h4", null, s.title), make("time", null, s.date));
    $("#storyTrack").append(a);
  });

  S.contact.forEach((c, i) => {
    const a = make("a", "band"); a.href = c.href;
    a.style.cssText = `--i:${i};background:${c.bg};color:${c.fg}`;
    a.append(icon("arrow", "band__in"), make("span", "band__label", c.label), icon("arrow", "band__out"));
    $("#bands").append(a);
  });

  S.menu.links.forEach(l => {
    const a = make("a"); a.href = l.href;
    a.append(icon("arrow"), document.createTextNode(l.label));
    $("#menuLinks").append(a);
    $("#footerLinks").append(link(make("a"), l));
  });
  S.footer.social.forEach(l => {
    $("#menuSocial").append(link(make("a"), l));
    $("#footerSocial").append(link(make("a"), l));
  });
  link($("#footerMail"), { label: S.footer.email, href: "mailto:" + S.footer.email });

  $("[data-motto]").append(...S.motto.map(t => make("span", null, t)));
  const clock = () => {
    $("[data-clock]").textContent = new Intl.DateTimeFormat("en-US", {
      hour: "numeric", minute: "2-digit", timeZone: S.timezone.zone
    }).format(new Date());
    $("[data-zone]").textContent = S.timezone.label;
  };
  clock(); setInterval(clock, 15000);

  /* ---- clock and motto take a colour that reads on whatever is behind them ---- */
  const edges = $$(".edge");
  const edgeColor = (x, y) => {
    if (document.body.classList.contains("menu-open")) return "var(--cream)";
    for (const el of document.elementsFromPoint(x, y)) {
      if (el.closest(".stories__stick")) return "var(--black)";
      const band = el.closest(".band");
      if (band) return band.style.color;
      if (el.closest(".intro__stick")) return "var(--bright)";
      if (el.closest(".about__stick, .routes__stick, .footer")) return "var(--cream)";
      const layer = el.closest(".hero__layer--bright");
      if (layer) return "var(--black)";
      if (el.closest(".hero__stick")) return "var(--cream)";
    }
    return "var(--cream)";
  };
  let edgeTick = 0;
  gsap.ticker.add(() => {
    if (++edgeTick % 6 || innerWidth <= 820) return;
    edges.forEach(e => {
      const r = e.getBoundingClientRect();
      e.style.color = edgeColor(r.left - 6, r.top + r.height / 2);
    });
  });

  /* ---- contour lines ---- */
  const topo = svg => {
    const W = 1200, H = 800;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    const ridge = [[0, 40], [.14, -55], [.27, 10], [.43, -150], [.56, -20], [.7, -95], [.84, 25], [1, -45]];
    let html = "";
    for (let k = -2; k < 26; k++) {
      const base = k * 38 + 40, amp = .55 + .55 * Math.sin(k * .23 + 1);
      html += `<path d="M${ridge.map(([x, y], j) =>
        `${(x * W).toFixed(0)} ${(base + y * amp + Math.sin(k * .7 + j) * 9).toFixed(0)}`).join(" L")}"/>`;
    }
    svg.innerHTML = html;
  };
  $$("[data-topo]").forEach(topo);

  /* ---- scroll ---- */
  gsap.registerPlugin(ScrollTrigger);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;
  if (!reduce) {
    lenis = new Lenis({ lerp: .1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  const mm = gsap.matchMedia();
  mm.add({ wide: "(min-width: 821px)", narrow: "(max-width: 820px)" }, ctx => {
    const wide = ctx.conditions.wide;
    gsap.to(".rail__fill", {
      [wide ? "scaleY" : "scaleX"]: 1, ease: "none",
      startAt: { scaleX: wide ? 1 : 0, scaleY: wide ? 0 : 1 },
      scrollTrigger: { start: 0, end: "max", scrub: true }
    });
    if (!wide) return;

    const vh = () => $(".hero__stick").offsetHeight;
    const st = (trigger, start, end) => ({ trigger, start, end, scrub: true, invalidateOnRefresh: true });

    // hero: the two panels slide off and the photo takes the screen
    const hero = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: st("#hero", "top top", () => "+=" + vh() * 1.15) });
    hero.to(".hero__layer--dark", { clipPath: "polygon(0% 0%, 0% 0%, 0% 30%, 0% 100%, 0% 100%)" }, 0)
        .to(".hero__layer--bright", { clipPath: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)" }, 0)
        .to(".hero__layer--light .hero__title", { yPercent: -125, ease: "power1.in" }, .15)
        .to(".hero__layer--light .hero__text, .hero__layer--light .hero__arrow", { autoAlpha: 0, duration: .3 }, .2);

    // angled wipes for sections that scroll up over the previous one
    const wipe = (sel, a, b, c) => gsap.fromTo(sel,
      { "--c1": a + "%", "--c2": b + "%", "--c3": c + "%" },
      { "--c1": "0%", "--c2": "0%", "--c3": "0%", ease: "power1.in",
        scrollTrigger: st($(sel).parentElement, "top bottom", "top top") });
    wipe(".intro__stick", 9, 26, 4);
    wipe(".about__stick", 24, 3, 15);
    wipe(".stories__stick", 8, 24, 30);

    $$(".intro .display .ln > span").forEach((s, i) => gsap.from(s, {
      yPercent: 110, duration: 1, delay: i * .09, ease: "power4.out",
      scrollTrigger: { trigger: "#intro", start: "top 35%", toggleActions: "play none none reverse" }
    }));
    gsap.from(".intro__texts > *", {
      y: 40, autoAlpha: 0, stagger: .1, duration: .9, ease: "power3.out",
      scrollTrigger: { trigger: "#intro", start: "top 25%", toggleActions: "play none none reverse" }
    });

    // about
    gsap.fromTo(".about__bg", { yPercent: 4 }, { yPercent: -4, ease: "none", scrollTrigger: st("#about", "top bottom", "bottom top") });
    const ab = gsap.timeline({ scrollTrigger: { trigger: "#about", start: "top 30%", toggleActions: "play none none reverse" } });
    ab.from(".about__title .ln > span", { xPercent: -110, stagger: .1, duration: 1.1, ease: "power4.out" }, 0)
      .from(".rule--v", { scaleY: 0, duration: 1.1, ease: "power3.inOut" }, .1)
      .from(".rule--h", { scaleX: 0, duration: 1.1, ease: "power3.inOut" }, .25)
      .from(".about__lead, .about__mark, .about__copy > *", { y: 46, autoAlpha: 0, stagger: .1, duration: .9, ease: "power3.out" }, .35);

    // routes: a slit opens into a diamond, then fills the screen
    const slit = ".routes__stick";
    gsap.set(slit, { "--px": "22%", "--px2": "40%" });
    gsap.timeline({ scrollTrigger: st("#routes", "top top", () => "+=" + vh()) })
      .fromTo(slit, { "--t": "50%", "--b": "50%" }, { "--t": "-20%", "--b": "118%", duration: .72, ease: "power1.in" })
      .set(slit, { clipPath: "polygon(0% 50%, 22% -20%, 100% 50%, 100% 50%, 40% 118%, 0% 50%)" })
      .to(slit, { clipPath: "polygon(0% -200%, 22% -200%, 100% -200%, 100% 300%, 40% 300%, 0% 300%)", duration: .28, ease: "power1.in" });

    const rows = $$(".route"), pics = $$("img", preview);
    let active = -1;
    const pick = i => {
      if (i === active) return;
      active = i;
      rows.forEach((r, j) => r.classList.toggle("on", j === i));
      pics.forEach((p, j) => p.classList.toggle("on", j === i));
      preview.classList.toggle("show", i >= 0);
      if (i >= 0) preview.style.setProperty("--py", (i - (rows.length - 1) / 2) * 34 + "px");
    };
    const handlers = rows.map((r, i) => {
      const h = () => pick(i);
      r.addEventListener("pointerenter", h);
      return h;
    });
    ScrollTrigger.create({
      trigger: "#routes", start: () => "top+=" + vh() * 1.55 + " top", end: () => "top+=" + vh() * 3.2 + " top",
      invalidateOnRefresh: true,
      onUpdate: s => pick(Math.min(rows.length - 1, Math.floor(s.progress * rows.length))),
      onLeave: () => pick(-1), onLeaveBack: () => pick(-1)
    });
    const show = gsap.timeline({ scrollTrigger: st("#routes", () => "top+=" + vh() * 1.2 + " top", () => "top+=" + vh() * 3.7 + " top") });
    show.to(rows, { "--o": 1, "--y": "0px", stagger: .025, duration: .12, ease: "power2.out" })
        .to({}, { duration: .66 })
        .to(rows, { "--o": 0, "--y": "-40px", stagger: .02, duration: .1, ease: "power2.in" });
    $$(".routes__title .ln > span").forEach((s, i) => gsap.from(s, {
      yPercent: 110, ease: "power3.out",
      scrollTrigger: st("#routes", () => "top+=" + vh() * (.25 + i * .06) + " top", () => "top+=" + vh() * (.75 + i * .07) + " top")
    }));
    gsap.from(".routes__box .btn--black", { autoAlpha: 0, y: 30, scrollTrigger: st("#routes", () => "top+=" + vh() + " top", () => "top+=" + vh() * 1.2 + " top") });

    // stories: vertical scroll drives the row of cards
    const sTrack = $("#storyTrack"), sec = $("#stories");
    const travel = () => Math.max(0, sTrack.scrollWidth - $(".stories__right").clientWidth);
    const size = () => sec.style.height = (vh() * 3 + travel()) + "px";
    size();
    ScrollTrigger.addEventListener("refreshInit", size);
    gsap.to(sTrack, {
      x: () => -travel(), ease: "none",
      scrollTrigger: st("#stories", () => "top+=" + vh() * .15 + " top", () => "top+=" + (vh() * .15 + travel()) + " top")
    });
    gsap.from(".stories__head .ln > span", {
      yPercent: 110, stagger: .12, duration: 1, ease: "power4.out",
      scrollTrigger: { trigger: "#stories", start: "top 30%", toggleActions: "play none none reverse" }
    });

    // contact: three bands stack up over the stories
    gsap.timeline({ scrollTrigger: st("#contact", "top top", () => "+=" + vh() * 1.6) })
      .fromTo(".band", { y: (i) => vh() * (1 - i / 3) }, { y: 0, stagger: .22, duration: .56, ease: "power2.out" });

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", size);
      sec.style.height = "";
      rows.forEach((r, i) => r.removeEventListener("pointerenter", handlers[i]));
    };
  });

  /* ---- menu ---- */
  const menu = $("#menu"), btn = $("#menuBtn");
  const setMenu = open => {
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  btn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

  // where each section is fully on screen
  const landing = hash => {
    const el = $(hash);
    if (!el) return null;
    const top = el.getBoundingClientRect().top + scrollY;
    if (innerWidth <= 820) return Math.max(0, top - (hash === "#hero" ? 0 : 56));
    const extra = { "#routes": 1.1, "#contact": 1.65 }[hash] || 0;
    return top + extra * $(".hero__stick").offsetHeight;
  };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    const hash = a.getAttribute("href");
    if (hash === "#") return;
    setMenu(false);
    const y = landing(hash);
    if (y == null) return;
    lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo(0, y);
  });

  /* ---- loader ---- */
  const loader = $("#loader"), fill = $(".loader__fill"), pct = $(".loader__pct");
  const state = { p: 0 };
  const draw = () => {
    const p = state.p, y = (lo, hi) => (lo + (hi - lo) * p).toFixed(2) + "%";
    fill.style.setProperty("--a", y(104, -4));
    fill.style.setProperty("--b", y(98, -22));
    fill.style.setProperty("--c", y(108, -2));
    fill.style.setProperty("--d", y(99, -18));
    fill.style.setProperty("--e", y(105, -6));
    pct.textContent = Math.round(p * 100) + "%";
  };
  scrollTo(0, 0);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const first = new Promise(res => {
    const img = slides[0];
    if (img.complete) return res();
    img.addEventListener("load", res, { once: true });
    img.addEventListener("error", res, { once: true });
    setTimeout(res, 6000);
  });
  const reveal = () => {
    gsap.timeline()
      .call(() => loader.classList.add("is-full"))
      .to(loader, { autoAlpha: 0, duration: .7, ease: "power2.inOut" }, "+=.85")
      .add(() => {
        document.body.classList.remove("is-loading");
        lenis && lenis.start();
        ScrollTrigger.refresh();
      }, "-=.6")
      .from(".hero__title .ln > span", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: (i) => (i % 2) * .1 }, "-=.55");
  };
  gsap.to(state, { p: .82, duration: 1.5, ease: "power1.inOut", onUpdate: draw, onComplete: () => {
    first.then(() => gsap.to(state, { p: 1, duration: .6, ease: "power2.out", onUpdate: draw, onComplete: reveal }));
  }});
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
