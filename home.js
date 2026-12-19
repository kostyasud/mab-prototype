const icon = name => `<img class="glyph" src="images/${name}.svg" alt="">`;
const arrow = `<span class="round">${icon("arrow-right")}</span>`;

function homePage() {
  const formats = [
    ["school", "training", "Тренировки", "Индивидуальные и групповые занятия"],
    ["club", "club", "Клуб", "Русский бильярд, пул и VIP‑залы"],
    ["tournaments", "cup", "Турниры", "Соревнования для игроков разного уровня"],
    ["online", "video", "Онлайн-школа", "Видеоуроки и занятия с тренером"]
  ];
  const courses = [
    ["osnovy", "Основы русского бильярда", 3900],
    ["rezka", "Резка чужих шаров", 4300],
    ["svoyaki", "Свояки", 4900]
  ];
  const products = [
    ["kii", "cue", "Двусоставной кий Vantex № 2507001", 28000],
    ["stoly", "table", "Стол «Турнирный II»", 326800],
    ["aksessuary", "chalk", "Мел Taom Chalk 2.0 Blue", 2650]
  ];
  return `<div class="home">
    <section class="hero">
      <img class="hero-art" src="images/academy-hero.webp" width="1280" height="390" alt="Бильярдист МАБ готовится к удару" fetchpriority="high">
      <div class="shell">
        <p class="eyebrow">Международная академия бильярда</p>
        <h1>Развивай свою<br>игру с МАБ</h1>
        <p class="disciplines">Тренировки <span>·</span> Клуб <span>·</span> Турниры <span>·</span> Сообщество</p>
        <div class="ctas">
          <a class="cta primary" href="#/shkola">Записаться на тренировку ${icon("arrow-right")}</a>
          <a class="cta" href="#/klub/bron">${icon("calendar-days")} Бронь стола</a>
        </div>
      </div>
    </section>

    <nav class="benefits" aria-label="Возможности академии">
      <div class="shell">
        <a href="#/shkola">${icon("graduation-cap")}<span><b>Обучение</b>для любого уровня</span></a>
        <a href="#/turniry/rejting">${icon("trophy")}<span><b>Турниры</b>и рейтинги</span></a>
        <a href="#/klub/kak-dobratsya">${icon("map-pin")}<span><b>Клуб на Соколе</b>3–4 минуты от метро</span></a>
        <a href="#/online">${icon("circle-play")}<span><b>Видеоуроки</b>с тренером</span></a>
      </div>
    </nav>

    <section class="formats">
      <div class="shell">
        <h2>Выбери свой формат</h2>
        <div class="format-grid">
          ${formats.map(([id, photo, title, text]) => `
            <button class="panel format" type="button" data-section="home-${id}">
              <img class="cover" src="images/format-${photo}.webp" alt="">
              <span class="format-copy"><b>${title}</b><span>${text}</span>${arrow}</span>
            </button>`).join("")}
        </div>
      </div>
    </section>

    <section class="band school" id="home-school">
      <div class="shell">
        <div class="heading">
          <div><p class="eyebrow">Школа МАБ</p><h2>Научись играть в бильярд</h2></div>
          <a class="text-link" href="#/shkola/vzroslaya/raspisanie">${icon("clock-3")} Расписание занятий</a>
        </div>
        <div class="pair">
          <a class="panel program" href="#/shkola/vzroslaya">
            <img class="cover" src="images/home-school-adult.webp" loading="lazy" alt="Тренер показывает ученику, как держать кий">
            <div class="pad">
              <h3>Взрослая школа</h3>
              <p>В группе до 6 человек. Пробное занятие длится час: до 17:00 — ${rub(2400)}, после 17:00 — ${rub(2800)}.</p>
              <span class="text-link">Записаться на пробное ${icon("arrow-right")}</span>
            </div>
          </a>
          <a class="panel program" href="#/detskaya">
            <img class="cover" src="images/kids.webp" loading="lazy" alt="Дети на занятии в академии">
            <div class="pad">
              <h3>Детская школа МАБ-Kids</h3>
              <p>Для детей от 7 до 18 лет. Учимся рассчитывать силу удара, продумывать ходы и играть на соревнованиях.</p>
              <span class="text-link">Выбрать группу ${icon("arrow-right")}</span>
            </div>
          </a>
        </div>
        <p class="school-note">${icon("users-round")} В академии постоянно занимаются более 300 учеников.</p>
      </div>
    </section>

    <section class="band club" id="home-club">
      <div class="shell split">
        <div class="halls" role="region" aria-label="Фотографии залов">
          <div class="hall-track" tabindex="0">
            ${["Большой зал", "Столы в клубе", "VIP-зал"].map((alt, i) => `<img src="images/home-club-${i+1}.webp" loading="lazy" alt="${alt}">`).join("")}
          </div>
          <div class="controls">
            <button class="round" type="button" aria-label="Предыдущее фото">${icon("arrow-left")}</button>
            <button class="round" type="button" aria-label="Следующее фото">${icon("arrow-right")}</button>
          </div>
        </div>
        <div class="copy">
          <p class="eyebrow">Клуб МАБ</p>
          <h2>Бильярд на Соколе</h2>
          <p>В большом зале можно сыграть в пирамиду или пул, а в малом — записать партию на видео. Для большой компании объединим два VIP-зала.</p>
          <div class="stats">
            <div><b>16</b>столов для русского бильярда</div>
            <div><b>6</b>столов для пула</div>
            <div><b>2</b>VIP-зала</div>
          </div>
          <div class="ctas">
            <a class="cta primary" href="#/klub/bron">Забронировать стол ${icon("arrow-right")}</a>
            <a class="cta" href="#/klub">О клубе</a>
          </div>
        </div>
      </div>
    </section>

    <section class="band tournament" id="home-tournaments">
      <img class="cover" src="images/home-tournaments.webp" loading="lazy" alt="Участники и зрители турнира в клубе МАБ">
      <div class="shell">
        <div class="copy">
          <p class="eyebrow">Турниры МАБ</p>
          <h2>Проверь себя в игре</h2>
          <p>Выбирай дисциплину: пул-8, пул-9, свободную пирамиду или свободную пирамиду с продолжением.</p>
          <ul class="perks">
            <li>${icon("target")} Испытай новые приёмы в матче</li>
            <li>${icon("medal")} Поборись за призы в финале</li>
            <li>${icon("users-round")} Найди партнёров для тренировок</li>
          </ul>
          <a class="cta primary" href="#/turniry">Календарь турниров ${icon("arrow-right")}</a>
        </div>
      </div>
    </section>

    <section class="band trips" id="home-trips">
      <div class="shell split">
        <img class="trip-photo" src="images/home-trips.webp" loading="lazy" alt="Участники выезда академии">
        <div class="copy">
          <p class="eyebrow">Сезон 2027</p>
          <h2>Выезды с МАБ</h2>
          <div class="rows">
            <a href="#/vyezdy/blizhajshie"><span><small>6–10 января</small>Владимир и Суздаль</span>${icon("arrow-up-right")}</a>
            <a href="#/vyezdy/blizhajshie"><span><small>21–28 февраля</small>Пхукет, Таиланд</span>${icon("arrow-up-right")}</a>
          </div>
          <a class="text-link" href="#/vyezdy">${icon("plane")} Все выезды ${icon("arrow-right")}</a>
        </div>
      </div>
    </section>

    <section class="band online" id="home-online">
      <div class="shell split">
        <div class="copy">
          <p class="eyebrow">Онлайн-школа</p>
          <h2>Видеокурсы Ярослава Гладского</h2>
          <p>Смотри уроки в своём темпе, отрабатывай удары за столом и задавай вопросы тренеру и куратору в чате.</p>
          <a class="cta" href="#/online">${icon("book-open")} Об онлайн-школе</a>
        </div>
        <div class="rows">
          ${courses.map(([slug, title, price]) => `<a href="#/online/${slug}">${icon("circle-play")}
            <span>${title}<small>Базовый тариф · ${rub(price)}</small></span>${icon("arrow-up-right")}</a>`).join("")}
        </div>
      </div>
    </section>

    <section class="band shop" id="home-shop">
      <div class="shell">
        <div class="heading">
          <div><p class="eyebrow">Магазин МАБ</p><h2>Всё для бильярда</h2></div>
          <a href="#/magazin" class="text-link">Весь каталог ${icon("arrow-right")}</a>
        </div>
        <div class="goods">
          ${products.map(([category, photo, name, price]) => `<a class="panel product-card" href="#/magazin/${category}">
            <img class="cover ${photo}" src="images/${photo}.webp" loading="lazy" alt="">
            <div class="pad"><h3>${name}</h3><small>В наличии</small><b>${rub(price)}</b>${arrow}</div>
          </a>`).join("")}
        </div>
        <a class="text-link" href="#/shkola/vzroslaya/sertifikaty">${icon("gift")} Подарочные сертификаты ${icon("arrow-right")}</a>
      </div>
    </section>

    <div class="band partners">
      <div class="shell pair">
        <section class="panel pad" id="home-franchise">
          ${icon("store")}<h2>Франшиза МАБ</h2>
          <p>Открой клуб в своём городе со школой для взрослых и детей, рестораном и турнирами.</p>
          <a class="text-link" href="#/franshiza">О франшизе ${icon("arrow-right")}</a>
        </section>
        <section class="panel pad" id="home-association">
          ${icon("handshake")}<h2>Ассоциация МАБ</h2>
          <p>Спортсмены, клубы и компании могут подать заявку на вступление в ассоциацию.</p>
          <a class="text-link" href="#/associaciya">Об ассоциации ${icon("arrow-right")}</a>
        </section>
      </div>
    </div>

    <section class="visit">
      <div class="shell">
        <div><h2>Приходи в МАБ</h2>
          <a class="text-link" href="#/klub/kak-dobratsya">${icon("map-pin")} Метро «Сокол», Ленинградский проспект, 80/17 ${icon("arrow-up-right")}</a>
        </div>
        <div class="ctas">
          <a class="cta primary" href="#/shkola">Записаться на тренировку ${icon("arrow-right")}</a>
          <a class="cta" href="#/klub/bron">Забронировать стол</a>
        </div>
      </div>
    </section>
  </div>`;
}

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const riseEase = "cubic-bezier(.22, 1, .36, 1)";
let firstView = true;
let reveals;

function scrollMode() {
  return reduceMotion.matches ? "instant" : "smooth";
}

// Only the first viewport participates in loading. The rest stays lazy.
function showIntro(home) {
  const curtain = document.createElement("div");
  curtain.className = "intro";
  curtain.setAttribute("aria-hidden", "true");
  curtain.innerHTML = `<div class="intro-mark">МАБ</div>
    <div class="intro-count">${[1, 10, 10].map(last =>
      `<span><i>${Array.from({length: last + 1}, (_, n) => n % 10).join("<br>")}</i></span>`
    ).join("")}<em>%</em></div><div class="intro-progress"></div>`;
  document.body.append(curtain);
  const wheels = curtain.querySelectorAll("i");
  const bar = curtain.querySelector(".intro-progress");
  const resources = [
    ...Array.from(home.querySelectorAll(".hero-art, .format img.cover"), image => image.decode()),
    document.fonts.ready
  ];
  let ready = 0;
  const loaded = () => ready++;
  resources.forEach(resource => resource.then(loaded, loaded));

  const start = performance.now();
  const controller = new AbortController();
  let frame;
  const deadline = setTimeout(finish, 3200);
  function finish() {
    clearTimeout(deadline);
    cancelAnimationFrame(frame);
    controller.abort();
    curtain.remove();
  }
  const options = {signal: controller.signal, passive: true};
  for (const event of ["pointerdown", "touchstart", "wheel", "keydown", "hashchange", "pagehide"]) {
    window.addEventListener(event, finish, options);
  }
  reduceMotion.addEventListener("change", finish, options);
  curtain.addEventListener("animationend", finish, options);

  function tick(now) {
    const elapsed = Math.max(0, now - start);
    const progress = Math.min(1, elapsed / 700, ready / resources.length);
    const value = Math.floor(progress * 100);
    wheels[0].style.transform = `translateY(-${Math.floor(value / 100)}em)`;
    wheels[1].style.transform = `translateY(-${Math.floor(value / 10)}em)`;
    wheels[2].style.transform = `translateY(-${(progress * 100) % 10}em)`;
    bar.style.transform = `scaleX(${progress})`;
    if (elapsed > 2100 || (progress === 1 && elapsed > 900)) {
      curtain.classList.add("exit");
    } else {
      frame = requestAnimationFrame(tick);
    }
  }
  frame = requestAnimationFrame(tick);
}

function revealHome(home) {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(entries => {
    let delay = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const node = entry.target;
      observer.unobserve(node);
      if (reduceMotion.matches || node.matches(":focus-within")) continue;
      const photo = node.matches(".trip-photo, .halls");
      const from = photo
        ? {clipPath: "inset(0 0 42% round 16px)"}
        : {opacity: 0, transform: "translateY(32px)"};
      const to = photo
        ? {clipPath: "inset(0 0 0 round 16px)"}
        : {opacity: 1, transform: "translateY(0)"};
      node.animate([from, to], {duration: 760, delay, easing: riseEase, fill: "backwards"});
      delay = Math.min(210, delay + 70);
    }
  }, {rootMargin: "0px 0px -4% 0px"});
  home.querySelectorAll(".format, .band .heading, .panel:not(.format), .copy, .trip-photo, .halls, .online .rows a, .visit .shell")
    .forEach(node => observer.observe(node));
  return observer;
}

function initHome() {
  const home = document.querySelector(".home");
  reveals?.disconnect();
  const enter = firstView;
  firstView = false;
  if (!home) return;
  if (!reduceMotion.matches) {
    if (enter) showIntro(home);
    reveals = revealHome(home);
  }
  home.querySelectorAll("[data-section]").forEach(button => {
    button.addEventListener("click", () => {
      const section = document.getElementById(button.dataset.section);
      section.tabIndex = -1;
      section.focus({preventScroll: true});
      section.scrollIntoView({behavior: scrollMode()});
    });
  });
  const track = home.querySelector(".hall-track");
  home.querySelectorAll(".controls button").forEach((button, i) => {
    button.addEventListener("click", () => {
      const count = track.children.length;
      const current = Math.round(track.scrollLeft / track.clientWidth);
      const next = (current + (i ? 1 : -1) + count) % count;
      track.scrollTo({left: next * track.clientWidth, behavior: scrollMode()});
    });
  });
}

function initSiteNavigation(items) {
  const header = document.querySelector("header");
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("nav-toggle");
  const mobile = matchMedia("(max-width: 959px)");
  const homeLink = header.querySelector(".logo");
  document.querySelector(".foot-nav .logo").innerHTML = homeLink.innerHTML;
  document.querySelector(".foot-nav nav").innerHTML = items.map(item => `<a href="#${item.href}">${item.title}</a>`).join("");
  document.querySelector(".foot-nav button").onclick = () => {
    homeLink.focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: scrollMode()});
  };

  function closeMenus() {
    header.querySelectorAll('[aria-expanded="true"]').forEach(node => node.setAttribute("aria-expanded", "false"));
    nav.classList.remove("open");
  }
  function setMenu(button, open) {
    header.querySelectorAll(".menu button").forEach(node => node.setAttribute("aria-expanded", String(node === button && open)));
  }
  nav.addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse" || mobile.matches) return;
    const link = event.target.closest(".menu > a");
    if (link) setMenu(link.nextElementSibling, true);
  });
  nav.addEventListener("pointerout", event => {
    if (event.pointerType !== "mouse" || mobile.matches) return;
    const menu = event.target.closest(".menu");
    if (menu && !menu.contains(event.relatedTarget) && !menu.contains(document.activeElement)) setMenu(null, false);
  });
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    closeMenus();
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (open) nav.querySelector("a").focus();
  });
  document.addEventListener("click", event => {
    const button = event.target.closest(".menu > button");
    if (button) setMenu(button, button.getAttribute("aria-expanded") !== "true");
    else if (!header.contains(event.target) || event.target.closest("a")) closeMenus();
    if (event.target.closest('a[href="#/"]') && path() === "/") window.scrollTo({top: 0, behavior: scrollMode()});
  });
  header.addEventListener("focusout", event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenus();
    else if (!event.target.closest(".menu")?.contains(event.relatedTarget)) setMenu(null, false);
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const button = header.querySelector('.menu button[aria-expanded="true"]');
    if (button) {
      setMenu(null, false);
      button.focus();
    } else if (nav.classList.contains("open")) {
      closeMenus();
      toggle.focus();
    }
  });
  mobile.addEventListener("change", closeMenus);
  window.addEventListener("hashchange", closeMenus);
}
