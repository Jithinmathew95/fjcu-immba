(function () {
  const STORAGE = "immba-lang";
  const page = document.body.dataset.page || "home";

  function lang() {
    return document.documentElement.lang === "zh" ? "zh" : "en";
  }

  function syncLangSwitch() {
    const btn = document.querySelector("[data-lang-switch]");
    if (!btn) return;
    const isZh = lang() === "zh";
    btn.textContent = isZh ? "English" : "中文版";
    btn.setAttribute("aria-label", isZh ? "Switch to English" : "切換至中文版");
  }

  function setLang(next) {
    const value = next === "zh" ? "zh" : "en";
    document.documentElement.lang = value;
    localStorage.setItem(STORAGE, value);
    syncLangSwitch();
    renderDynamic();
  }

  function header() {
    return `
      <a class="skip" href="#main">Skip to content</a>
      <div class="notice-bar" role="note">
        <div class="notice-bar-inner">
          <p class="notice-bar-text">
            <span data-en>This is a teaching demonstration site by Jithin Mathew</span>
            <span data-zh>本網站為 Jithin Mathew 的教學示範網站</span>
            <span class="notice-bar-sep" aria-hidden="true">/</span>
            <a href="https://www.management.fju.edu.tw/esubweb/immbaengindex/" target="_blank" rel="noreferrer" data-en>Official website</a>
            <a href="https://www.management.fju.edu.tw/subweb/immba/" target="_blank" rel="noreferrer" data-zh>官方網站</a>
          </p>
        </div>
      </div>
      <header class="site-header">
        <div class="brand-bar">
          <div class="brand">
            <a class="logo-link" href="admin.html">
              <img class="logo" src="assets/fjcu-logo.svg?v=3" width="64" height="64" alt="">
              <span class="visually-hidden" data-en>Staff back-office</span>
              <span class="visually-hidden" data-zh>同仁後台</span>
            </a>
            <a class="brand-text" href="index.html">
              <span class="brand-university" data-en>Fu Jen Catholic University</span>
              <span class="brand-university" data-zh>輔仁大學</span>
              <strong class="brand-program" data-en>International MBA (imMBA)</strong>
              <strong class="brand-program" data-zh>國際經營管理碩士班（imMBA）</strong>
            </a>
          </div>
          <button type="button" class="nav-collapse" data-collapse-nav aria-expanded="true">
            <span data-en data-collapse-label>Collapse menu</span>
            <span data-zh data-collapse-label>收合選單</span>
          </button>
        </div>
        <div class="nav-bar" data-nav>
          <div class="nav-bar-inner">
            <button class="menu-btn" type="button" data-menu>Menu</button>
            <nav data-main-nav>
              <ul>
                <li class="has-sub">
                  <a data-nav-link="about-parent" href="about.html"><span data-en>About</span><span data-zh>關於</span></a>
                  <ul class="submenu">
                    <li><a data-nav-link="about" href="about.html"><span data-en>Overview and Ranking</span><span data-zh>特色與排名</span></a></li>
                    <li><a data-nav-link="environment" href="learning-environment.html"><span data-en>Our Learning Environment</span><span data-zh>學習環境</span></a></li>
                  </ul>
                </li>
                <li class="has-sub">
                  <a data-nav-link="admissions" href="admissions.html"><span data-en>Admissions</span><span data-zh>招生資訊</span></a>
                  <ul class="submenu">
                    <li><a data-nav-link="apply" href="admissions.html"><span data-en>Apply for Fu Jen imMBA</span><span data-zh>MBA招生資訊</span></a></li>
                  </ul>
                </li>
                <li class="has-sub">
                  <a data-nav-link="curriculum" href="curriculum.html"><span data-en>Courses</span><span data-zh>課程</span></a>
                  <ul class="submenu">
                    <li><a data-nav-link="requirements" href="curriculum.html"><span data-en>Curriculum and requirements</span><span data-zh>課程與修業規則</span></a></li>
                  </ul>
                </li>
                <li><a data-nav-link="faculty" href="faculty.html"><span data-en>Faculty</span><span data-zh>師資介紹</span></a></li>
                <li><a data-nav-link="dual" href="dual-degree.html"><span data-en>Dual Degree</span><span data-zh>雙聯學位</span></a></li>
                <li><a data-nav-link="marketplace" href="marketplace.html"><span data-en>Marketplace</span><span data-zh>市集</span></a></li>
                <li class="has-sub">
                  <a data-nav-link="more" href="guide.html"><span data-en>More</span><span data-zh>更多</span></a>
                  <ul class="submenu">
                    <li><a data-nav-link="guide" href="guide.html"><span data-en>imMBA Guide</span><span data-zh>就學指引</span></a></li>
                    <li><a data-nav-link="graduation" href="graduation.html"><span data-en>Graduation</span><span data-zh>畢業規定</span></a></li>
                    <li><a data-nav-link="exchange" href="exchange.html"><span data-en>Overseas Exchange</span><span data-zh>海外交換</span></a></li>
                    <li><a data-nav-link="events" href="events.html"><span data-en>Events</span><span data-zh>活動</span></a></li>
                    <li><a data-nav-link="downloads" href="downloads.html"><span data-en>Downloads</span><span data-zh>檔案下載</span></a></li>
                  </ul>
                </li>
                <li><a class="nav-news" data-nav-link="news" href="news.html"><span data-en>News</span><span data-zh>最新消息</span></a></li>
              </ul>
            </nav>
          </div>
        </div>
        <div class="nav-utility">
          <button type="button" class="lang-switch" data-lang-switch>中文版</button>
          <a class="nav-cta" href="admissions.html"><span data-en>Apply Now</span><span data-zh>立即申請</span></a>
        </div>
      </header>`;
  }

  function footer() {
    return `
      <section class="related-links" aria-labelledby="related-links-heading">
        <div class="wrap">
          <p class="kicker" style="color:var(--gold)" data-en>Related links</p>
          <p class="kicker" style="color:var(--gold)" data-zh>相關連結</p>
          <h2 id="related-links-heading" data-en>Find a page, a system, or a file.</h2>
          <h2 id="related-links-heading-zh" data-zh>前往站內頁面、校外系統或檔案。</h2>
          <div class="grid-4 related-grid">
            <div>
              <p class="meta" data-en>Internal</p>
              <p class="meta" data-zh>站內連結</p>
              <ul class="plain-list">
                <li><a href="admissions.html"><span data-en>Admissions</span><span data-zh>招生資訊</span></a></li>
                <li><a href="curriculum.html"><span data-en>Courses</span><span data-zh>課程</span></a></li>
                <li><a href="faculty.html"><span data-en>Faculty</span><span data-zh>師資介紹</span></a></li>
                <li><a href="marketplace.html"><span data-en>Marketplace</span><span data-zh>市集</span></a></li>
                <li><a href="gallery.html"><span data-en>Photo gallery</span><span data-zh>相片集錦</span></a></li>
                <li><a href="contact.html"><span data-en>Contact us</span><span data-zh>聯絡我們</span></a></li>
                <li><a href="admin-news.html"><span data-en>AdminNews</span><span data-zh>消息後台</span></a></li>
              </ul>
            </div>
            <div>
              <p class="meta" data-en>External</p>
              <p class="meta" data-zh>外部連結</p>
              <ul class="plain-list">
                <li><a class="link-external" href="https://www.management.fju.edu.tw/esubweb/immbaengindex/" target="_blank" rel="noreferrer" data-en>Official imMBA site</a><a class="link-external" href="https://www.management.fju.edu.tw/subweb/immba/" target="_blank" rel="noreferrer" data-zh>imMBA 官方網站</a></li>
                <li><a class="link-external" href="https://www.management.fju.edu.tw/index_en.php" target="_blank" rel="noreferrer" data-en>College of Management</a><a class="link-external" href="https://www.management.fju.edu.tw/" target="_blank" rel="noreferrer" data-zh>輔大管理學院</a></li>
                <li><a class="link-external" href="https://www.fju.edu.tw/" target="_blank" rel="noreferrer"><span data-en>Fu Jen Catholic University</span><span data-zh>輔仁大學</span></a></li>
                <li><a class="link-external" href="https://www.oie.fju.edu.tw/" target="_blank" rel="noreferrer"><span data-en>International Student Center</span><span data-zh>國際教育處</span></a></li>
              </ul>
            </div>
            <div>
              <p class="meta" data-en>Action</p>
              <p class="meta" data-zh>操作／申請</p>
              <ul class="plain-list">
                <li><a class="link-action" href="http://idsasys.oie.fju.edu.tw/" target="_blank" rel="noreferrer"><span data-en>Apply online</span><span data-zh>線上申請</span></a></li>
                <li><a class="link-action" href="contact.html"><span data-en>Send a message</span><span data-zh>線上留言</span></a></li>
                <li><a class="link-action" href="mailto:imMBA@mail.fju.edu.tw">imMBA@mail.fju.edu.tw</a></li>
                <li><a class="link-action" href="tel:+886229052750">+886-2-2905-2750</a></li>
                <li><a class="link-action" href="http://tuition.ga.fju.edu.tw/lnchargeStudent/index.jsp" target="_blank" rel="noreferrer"><span data-en>Tuition enquiry</span><span data-zh>學雜費查詢</span></a></li>
              </ul>
            </div>
            <div>
              <p class="meta" data-en>Documents</p>
              <p class="meta" data-zh>文件／資源</p>
              <ul class="plain-list">
                <li><a class="link-doc" href="https://www.management.fju.edu.tw/smarteditupfiles/immbaengindex/FJCU_115-1Admission.pdf" target="_blank" rel="noreferrer"><span data-en>Fall 2026 brochure (PDF)</span><span data-zh>115-1 招生簡章（PDF）</span></a></li>
                <li><a class="link-external" href="https://www.management.fju.edu.tw/esubweb/immbaengindex/download.php" target="_blank" rel="noreferrer" data-en>Official download page</a><a class="link-external" href="https://www.management.fju.edu.tw/subweb/immba/download.php" target="_blank" rel="noreferrer" data-zh>官方檔案下載</a></li>
                <li><a class="link-external" href="https://www.management.fju.edu.tw/esubweb/immbaengindex/class.php" target="_blank" rel="noreferrer"><span data-en>Course structures 112–115</span><span data-zh>112–115 修課結構</span></a></li>
                <li><a href="downloads.html"><span data-en>All downloads</span><span data-zh>本站檔案下載</span></a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <footer class="site-footer">
        <div class="wrap footer-grid">
          <div>
            <strong data-en>MBA Program in International Management</strong>
            <strong data-zh>國際經營管理碩士學位學程（imMBA）</strong>
            <p data-en>College of Management, Fu Jen Catholic University<br>Office LM208-1, No. 510 Zhongzheng Rd., Xinzhuang, New Taipei City 242062, Taiwan</p>
            <p data-zh>輔仁大學管理學院<br>242062 新北市新莊區中正路510號 LM208-1</p>
          </div>
          <div>
            <p><span data-en>Phone</span><span data-zh>電話</span> <a class="link-action" href="tel:+886229052750">+886-2-2905-2750</a><br><span data-en>Email</span><span data-zh>電子郵件</span> <a class="link-action" href="mailto:imMBA@mail.fju.edu.tw">imMBA@mail.fju.edu.tw</a></p>
            <p data-en>Ms. Chang, Programme Office</p>
            <p data-zh>張秘書／學程辦公室</p>
          </div>
          <div>
            <p><a href="contact.html"><span data-en>Contact</span><span data-zh>聯絡我們</span></a></p>
            <p><a href="gallery.html"><span data-en>Photo gallery</span><span data-zh>相片集錦</span></a></p>
            <p><a href="about.html"><span data-en>Overview and ranking</span><span data-zh>特色與排名</span></a></p>
            <p><a class="link-external" href="https://www.management.fju.edu.tw/esubweb/immbaengindex/" target="_blank" rel="noreferrer"><span data-en>Current official site</span><span data-zh>現行官方網站</span></a></p>
          </div>
        </div>
        <div class="wrap legal">
          <span data-en>A redesigned public site for FJCU imMBA. Programme facts follow the official College of Management pages. Always confirm dates and fees with the office before applying.</span>
          <span data-zh>本站為輔大 imMBA 重新設計的公開網站，內容對應管理學院官方學程資訊。申請前請以辦公室最新公告為準。</span>
        </div>
      </footer>`;
  }

  function formatDate(iso) {
    const [y, m, d] = iso.split("-");
    return lang() === "zh" ? `${y}/${m}/${d}` : `${d} ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][+m - 1]} ${y}`;
  }

  function escHtml(value) {
    return String(value || "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function formatBody(text) {
    return String(text || "")
      .split(/\n+/)
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => `<p>${escHtml(part)}</p>`)
      .join("");
  }

  function liveNews() {
    if (window.IMMBANews) return window.IMMBANews.getPublished();
    return window.IMMBA.news;
  }

  function newsSorted() {
    return [...liveNews()]
      .filter((n) => (n.status || "published") === "published")
      .sort((a, b) => {
        const orderA = Number.isFinite(Number(a.order)) ? Number(a.order) : 99;
        const orderB = Number.isFinite(Number(b.order)) ? Number(b.order) : 99;
        if (orderA !== orderB) return orderA - orderB;
        return b.date.localeCompare(a.date);
      });
  }

  function renderNewsList(target, limit) {
    if (!target) return;
    const q = (document.querySelector("[data-news-search]")?.value || "").trim().toLowerCase();
    const items = newsSorted().filter((n) => {
      if (!q) return true;
      return `${n.titleEn} ${n.titleZh} ${n.tagEn} ${n.tagZh} ${n.bodyEn} ${n.bodyZh}`.toLowerCase().includes(q);
    }).slice(0, limit || 99);

    const zh = lang() === "zh";
    const cards = items.map((n) => {
      const title = zh ? (n.titleZh || n.titleEn) : (n.titleEn || n.titleZh);
      const link = n.link
        ? `<p><a class="${/^https?:/i.test(n.link) ? "link-external" : "link-internal"}" href="${n.link}"${/^https?:/i.test(n.link) ? ' target="_blank" rel="noreferrer"' : ""}>${zh ? "相關連結" : "Related link"}</a></p>`
        : "";
      const photo = n.photo ? `<img class="news-photo" src="${n.photo}" alt="">` : "";
      return `
      <article class="news-card">
        ${photo}
        <time class="meta" datetime="${n.date}">${formatDate(n.date)}</time>
        <h3>${title}</h3>
        <p><a class="link-internal" href="news.html?id=${n.id}">${zh ? "查看詳情" : "View Details"}</a></p>
        ${link}
      </article>`;
    }).join("");
    target.innerHTML = (cards || `<p>${zh ? "沒有符合的消息。" : "No matching news."}</p>`) + newsSourceHtml();
  }

  function newsSourceHtml() {
    const zh = lang() === "zh";
    const href = zh
      ? "https://www.management.fju.edu.tw/subweb/immba/"
      : "https://www.management.fju.edu.tw/esubweb/immbaengindex/";
    const label = zh
      ? "輔仁大學管理學院國際經營管理碩士班（imMBA）官方網站"
      : "Fu Jen Catholic University, College of Management, imMBA official website";
    return `<p class="news-source">${zh ? "資料來源：" : "Source: "}<a class="link-external" href="${href}" target="_blank" rel="noreferrer">${label}</a></p>`;
  }

  function renderNewsDetail() {
    const host = document.querySelector("[data-news-detail]");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id");
    if (!id) {
      document.querySelector("[data-news-index]")?.classList.remove("hidden");
      host.classList.add("hidden");
      return;
    }
    const n = liveNews().find((x) => x.id === id);
    document.querySelector("[data-news-index]")?.classList.add("hidden");
    host.classList.remove("hidden");
    if (!n) {
      host.innerHTML = `<p>${lang() === "zh" ? "找不到這則消息。" : "News item not found."}</p>`;
      return;
    }
    const zh = lang() === "zh";
    const title = zh ? (n.titleZh || n.titleEn) : (n.titleEn || n.titleZh);
    const body = zh ? (n.bodyZh || n.bodyEn) : (n.bodyEn || n.bodyZh);
    const tag = zh ? (n.tagZh || n.tagEn) : (n.tagEn || n.tagZh);
    const link = n.link
      ? `<p><a class="${/^https?:/i.test(n.link) ? "link-external" : "link-internal"}" href="${n.link}"${/^https?:/i.test(n.link) ? ' target="_blank" rel="noreferrer"' : ""}>${zh ? "相關連結" : "Related link"}</a></p>`
      : "";
    const photo = n.photo ? `<img class="news-detail-photo" src="${n.photo}" alt="">` : "";
    host.innerHTML = `
      <p class="meta">${formatDate(n.date)}${tag ? ` · ${escHtml(tag)}` : ""}</p>
      <h1>${escHtml(title)}</h1>
      ${photo}
      <div class="prose">${formatBody(body)}
      ${link}
      ${newsSourceHtml()}
      <p><a class="btn btn-line" href="news.html">${zh ? "返回消息列表" : "Back to news"}</a></p></div>`;
  }

  function renderFaculty() {
    // Faculty cards come from Supabase in src/faculty.js. Do not fall back to data.js.
  }

  function renderHomeNews() {
    renderNewsList(document.querySelector("[data-home-news]"), 6);
  }

  function renderDynamic() {
    renderHomeNews();
    renderNewsList(document.querySelector("[data-news-list]"));
    renderNewsDetail();
    renderFaculty();
    observeReveal();
  }

  function observeReveal() {
    const pageName = document.body.dataset.page || "home";
    if (pageName === "admin-login" || pageName.startsWith("admin")) return;
    const revealSel = pageName === "marketplace"
      ? ".stats-grid > div, .card, .news-card, .faculty-card, .partner, .env-shot, .photo, .step"
      : ".hero-inner, .page-hero .wrap, .stats-grid > div, .card, .news-card, .faculty-card, .partner, .env-shot, .photo, .step";
    const nodes = document.querySelectorAll(revealSel);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((el) => el.classList.add("is-in"));
      return;
    }
    if (!observeReveal.io) {
      observeReveal.io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observeReveal.io.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    }
    nodes.forEach((el) => {
      if (el.classList.contains("is-in")) return;
      const rect = el.getBoundingClientRect();
      const visible = rect.top < window.innerHeight - 24 && rect.bottom > 0;
      if (visible) {
        el.classList.add("is-in");
        return;
      }
      el.classList.add("reveal");
      observeReveal.io.observe(el);
    });
  }

  function bindContact() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const subject = encodeURIComponent(`[imMBA] ${data.topic} — ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}\n${data.phone || ""}`);
      window.location.href = `mailto:imMBA@mail.fju.edu.tw?subject=${subject}&body=${body}`;
      const status = document.querySelector("[data-form-status]");
      if (status) {
        status.classList.remove("hidden");
        status.textContent = lang() === "zh"
          ? "已開啟您的電子郵件程式。若未開啟，請直接來信 imMBA@mail.fju.edu.tw。"
          : "Your email app should open. If it does not, write to imMBA@mail.fju.edu.tw.";
      }
    });
  }

  document.body.insertAdjacentHTML("afterbegin", header());
  document.body.insertAdjacentHTML("beforeend", footer());
  document.querySelectorAll(`[data-nav-link="${page}"]`).forEach((el) => el.classList.add("active"));
  if (page === "marketplace" || /marketplace/i.test(location.pathname)) {
    document.querySelector('[data-nav-link="marketplace"]')?.classList.add("active");
  }
  if (["about", "environment"].includes(page)) {
    document.querySelector('[data-nav-link="about-parent"]')?.classList.add("active");
  }
  if (["admissions", "scholarships", "apply"].includes(page)) {
    document.querySelector('[data-nav-link="admissions"]')?.classList.add("active");
  }
  if (page === "curriculum") {
    document.querySelector('[data-nav-link="requirements"]')?.classList.add("active");
  }
  if (["guide", "graduation", "exchange", "events", "downloads"].includes(page)) {
    document.querySelector('[data-nav-link="more"]')?.classList.add("active");
  }

  setLang(localStorage.getItem(STORAGE) || "en");

  document.querySelector("[data-lang-switch]")?.addEventListener("click", () => {
    setLang(lang() === "zh" ? "en" : "zh");
  });
  document.querySelector("[data-menu]")?.addEventListener("click", () => {
    document.querySelector("[data-main-nav]")?.classList.toggle("open");
  });

  (function bindSubmenus() {
    const nav = document.querySelector("[data-main-nav]");
    if (!nav) return;
    const items = [...nav.querySelectorAll(":scope > ul > li.has-sub")];
    let closeTimer = 0;

    function setOpen(item, open) {
      item.classList.toggle("is-open", open);
      item.querySelector(":scope > a")?.setAttribute("aria-expanded", String(open));
    }

    function closeAll(except) {
      items.forEach((item) => {
        if (item !== except) setOpen(item, false);
      });
    }

    function openItem(item) {
      window.clearTimeout(closeTimer);
      closeAll(item);
      setOpen(item, true);
    }

    items.forEach((item) => {
      const trigger = item.querySelector(":scope > a");
      if (!trigger) return;
      trigger.setAttribute("aria-haspopup", "true");
      trigger.setAttribute("aria-expanded", "false");
      item.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        openItem(item);
      });
      item.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "touch") return;
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(() => setOpen(item, false), 300);
      });
      trigger.addEventListener("click", (event) => {
        if (item.classList.contains("is-open")) return;
        event.preventDefault();
        openItem(item);
      });
      trigger.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " " && event.key !== "ArrowDown") return;
        if (item.classList.contains("is-open") && event.key === "Enter") return;
        event.preventDefault();
        openItem(item);
        item.querySelector(".submenu a")?.focus();
      });
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target)) closeAll();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeAll();
      nav.classList.remove("open");
    });
  })();

  const WEATHER_REFRESH_MS = 15 * 60 * 1000;
  const FX_REFRESH_MS = 60 * 60 * 1000;
  let weatherTimer;
  let fxTimer;

  const bi = (en, zh) => `<span data-en>${en}</span><span data-zh>${zh}</span>`;
  const taipeiTime = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Taipei", hour12: false });

  function widgetStatus(body, isError, en, zh) {
    body.innerHTML = `<p class="widget-status${isError ? " is-error" : ""}"${isError ? ' role="alert"' : ""}>${bi(en, zh)}</p>`;
  }

  const WEATHER_CODES = [
    [[0], "Clear", "晴朗"],
    [[1, 2], "Partly cloudy", "晴時多雲"],
    [[3], "Cloudy", "陰天"],
    [[45, 48], "Fog", "霧"],
    [[51, 53, 55, 56, 57], "Drizzle", "毛毛雨"],
    [[61, 63, 65, 66, 67], "Rain", "下雨"],
    [[71, 73, 75, 77, 85, 86], "Snow", "下雪"],
    [[80, 81, 82], "Showers", "陣雨"],
    [[95, 96, 99], "Thunderstorm", "雷雨"],
  ];

  function weatherCondition(code) {
    const match = WEATHER_CODES.find(([codes]) => codes.includes(code));
    return match ? `<span>${bi(match[1], match[2])}</span>` : "";
  }

  function showWeatherOffline(body) {
    widgetStatus(body, true, "You are offline. Weather will refresh when you reconnect.", "目前處於離線狀態，恢復連線後將自動更新天氣。");
  }

  async function loadWeather() {
    const card = document.querySelector("[data-weather]");
    const body = card?.querySelector("[data-weather-body]");
    if (!body) return;
    const refresh = card.querySelector("[data-weather-refresh]");
    if (refresh?.disabled) return;
    clearTimeout(weatherTimer);
    if (!navigator.onLine) {
      showWeatherOffline(body);
      return;
    }
    widgetStatus(body, false, "Loading weather…", "天氣載入中…");
    if (refresh) refresh.disabled = true;

    const url = "https://api.open-meteo.com/v1/forecast?latitude=25.0330&longitude=121.5654"
      + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code"
      + "&daily=temperature_2m_max,temperature_2m_min&forecast_days=1"
      + "&timezone=Asia%2FTaipei&wind_speed_unit=kmh";

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);

    try {
      const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const c = data.current;
      const fields = ["temperature_2m", "relative_humidity_2m", "apparent_temperature", "wind_speed_10m"];
      if (!c || fields.some((k) => typeof c[k] !== "number")) throw new Error("Missing weather data");

      const hi = data.daily?.temperature_2m_max?.[0];
      const lo = data.daily?.temperature_2m_min?.[0];
      const range = Number.isFinite(hi) && Number.isFinite(lo)
        ? `<span>${bi(`H:${Math.round(hi)}° L:${Math.round(lo)}°`, `高 ${Math.round(hi)}° 低 ${Math.round(lo)}°`)}</span>`
        : "";

      body.innerHTML = `
        <p class="widget-temp">${Math.round(c.temperature_2m)}°</p>
        <p class="widget-condition">${weatherCondition(c.weather_code)}${range}</p>
        <dl class="widget-stats">
          <div><dt>${bi("Feels like", "體感")}</dt><dd>${Math.round(c.apparent_temperature)}°</dd></div>
          <div><dt>${bi("Humidity", "濕度")}</dt><dd>${Math.round(c.relative_humidity_2m)}%</dd></div>
          <div><dt>${bi("Wind", "風速")}</dt><dd>${Math.round(c.wind_speed_10m)} km/h</dd></div>
        </dl>
        <p class="widget-meta">
          ${bi("Updated", "更新時間")} ${taipeiTime()} · ${bi("auto every 15 min", "每 15 分鐘自動更新")}<br>
          ${bi("Source:", "資料來源：")} <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a>
        </p>`;
    } catch (err) {
      if (navigator.onLine) {
        widgetStatus(body, true, "Weather is unavailable right now.", "目前無法取得天氣資訊。");
      } else {
        showWeatherOffline(body);
      }
    } finally {
      clearTimeout(timer);
      if (refresh) refresh.disabled = false;
      weatherTimer = setTimeout(loadWeather, WEATHER_REFRESH_MS);
    }
  }

  function showFxOffline(body) {
    widgetStatus(body, true, "You are offline. Rates will refresh when you reconnect.", "目前處於離線狀態，恢復連線後將自動更新匯率。");
  }

  async function loadFx() {
    const card = document.querySelector("[data-fx]");
    const body = card?.querySelector("[data-fx-body]");
    if (!body) return;
    const refresh = card.querySelector("[data-fx-refresh]");
    if (refresh?.disabled) return;
    clearTimeout(fxTimer);
    if (!navigator.onLine) {
      showFxOffline(body);
      return;
    }
    widgetStatus(body, false, "Loading exchange rates…", "正在載入匯率…");
    if (refresh) refresh.disabled = true;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD", { signal: controller.signal, cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const twd = data.rates?.TWD;
      const eur = data.rates?.EUR;
      if (data.result !== "success" || !Number.isFinite(twd) || !Number.isFinite(eur) || eur <= 0) {
        throw new Error("Invalid exchange rates");
      }

      const updated = new Date(data.time_last_update_unix * 1000);
      const date = (locale) => Number.isNaN(updated.getTime())
        ? ""
        : updated.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Taipei" });
      const row = (code, value) => `<li><span>1 ${code}</span><strong><small>NT$</small>${value.toFixed(2)}</strong></li>`;

      body.innerHTML = `
        <ul class="widget-rates">
          ${row("USD", twd)}
          ${row("EUR", twd / eur)}
        </ul>
        <p class="widget-meta">
          ${bi(`Rates of ${date("en-GB")}`, `匯率日期 ${date("zh-Hant")}`)}<br>
          ${bi("Checked", "查詢時間")} ${taipeiTime()} · ${bi("auto every hour", "每小時自動更新")}<br>
          ${bi("Source:", "資料來源：")} <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">ExchangeRate-API</a>
        </p>`;
    } catch (err) {
      if (navigator.onLine) {
        widgetStatus(body, true, "Exchange rates are unavailable right now.", "目前無法取得匯率資訊。");
      } else {
        showFxOffline(body);
      }
    } finally {
      clearTimeout(timer);
      if (refresh) refresh.disabled = false;
      fxTimer = setTimeout(loadFx, FX_REFRESH_MS);
    }
  }

  const NAV_COLLAPSE = "immba-nav-collapsed";
  function applyNavCollapse(collapsed) {
    document.body.classList.toggle("nav-collapsed", collapsed);
    const btn = document.querySelector("[data-collapse-nav]");
    if (!btn) return;
    btn.setAttribute("aria-expanded", String(!collapsed));
    btn.querySelectorAll("[data-collapse-label]").forEach((el) => {
      const isZh = el.hasAttribute("data-zh");
      el.textContent = collapsed
        ? (isZh ? "展開選單" : "Expand menu")
        : (isZh ? "收合選單" : "Collapse menu");
    });
  }
  applyNavCollapse(sessionStorage.getItem(NAV_COLLAPSE) === "1");
  document.querySelector("[data-collapse-nav]")?.addEventListener("click", () => {
    const next = !document.body.classList.contains("nav-collapsed");
    sessionStorage.setItem(NAV_COLLAPSE, next ? "1" : "0");
    applyNavCollapse(next);
  });

  document.querySelector("[data-news-search]")?.addEventListener("input", () => renderNewsList(document.querySelector("[data-news-list]")));
  document.querySelector("[data-faculty-search]")?.addEventListener("input", renderFaculty);
  bindContact();
  loadWeather();
  loadFx();
  if (document.querySelector("[data-weather]")) {
    window.addEventListener("offline", () => {
      clearTimeout(weatherTimer);
      showWeatherOffline(document.querySelector("[data-weather-body]"));
    });
    window.addEventListener("online", () => loadWeather());
    document.querySelector("[data-weather-refresh]")?.addEventListener("click", () => loadWeather());
  }
  if (document.querySelector("[data-fx]")) {
    window.addEventListener("offline", () => {
      clearTimeout(fxTimer);
      showFxOffline(document.querySelector("[data-fx-body]"));
    });
    window.addEventListener("online", () => loadFx());
    document.querySelector("[data-fx-refresh]")?.addEventListener("click", () => loadFx());
  }
  observeReveal();
  window.refreshImmbaNews = renderDynamic;
})();
