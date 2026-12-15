/* =========================================================
   Social Media Manager Portfolio – script.js
   Plain JavaScript, no libraries.
   ========================================================= */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------
     EDIT HERE: contact details used by the contact form
     ------------------------------------------------------ */
  var CONTACT = {
    email: "mahabubulislam.setlife@gmail.com",
    whatsapp: "8801842074353" // country code + number, no "+" or spaces
  };

  /* ------------------------------------------------------
     EDIT HERE: project case studies shown in the pop-up
     ------------------------------------------------------ */
  var PROJECTS = {
    p1: {
      title: "Project 01: Healthy food & lifestyle brand",
      objective: "Build brand awareness and promote healthy food products through attractive social media content.",
      deliverables: [
        "3 Facebook promotional posts",
        "2 Instagram product designs",
        "1 educational carousel",
        "1 weekly content calendar"
      ],
      caption:
        "🌿 Healthy choices, happier living! 💚\n" +
        "Enjoy premium nuts, delicious dates & quality healthy food essentials from Pamora Mart!\n\n" +
        "✨ Quality you can trust\n🌿 Goodness in every bite\n💚 Better choices, better living!\n\n" +
        "Choose healthy. Live happy!\n👉 Follow Pamora Mart for more!\n" +
        "#HealthyFood #PremiumNuts #DryFruits #PremiumDates #HealthyLifestyle #PamoraMart #Bangladesh"
    },
    p2: {
      title: "Project 02: Fashion & clothing brand",
      objective: "Promote export-quality fashion products and attract wholesale clothing buyers.",
      deliverables: [
        "New arrival promotional graphics",
        "Product catalogue post",
        "Wholesale offer banner",
        "Fashion collection carousel",
        "Weekly content calendar"
      ],
      caption:
        "New arrivals – premium fashion collection! 🔥\n" +
        "Upgrade your clothing collection with stylish, export-quality fashion products.\n\n" +
        "✔️ Premium quality\n✔️ Modern designs\n✔️ Multiple sizes\n✔️ Wholesale opportunities\n\n" +
        "Perfect for clothing retailers, resellers, and fashion entrepreneurs.\n" +
        "Message us for product details and wholesale inquiries.\n" +
        "#WholesaleFashion #ExportQualityClothing #FashionWholesale #ClothingBusiness"
    },
    p3: {
      title: "Project 03: Beauty & skincare brand",
      objective: "Create an elegant social media identity for a skincare business.",
      deliverables: [
        "Product promotional designs",
        "Skincare educational carousel",
        "Beauty tips posts",
        "Product launch campaign",
        "Audience engagement content"
      ],
      caption:
        "Your skincare routine deserves a little glow! ✨\n" +
        "Discover simple skincare inspiration and beauty tips to help you build a routine that works for you.\n\n" +
        "💗 Explore skincare essentials\n💗 Learn everyday beauty tips\n💗 Celebrate healthy-looking skin\n\n" +
        "Follow us for more beauty inspiration!\n" +
        "#SkincareRoutine #BeautyTips #SkincareCommunity #BeautyBrand"
    },
    p4: {
      title: "Project 04: Social media marketing strategy",
      objective: "Increase brand awareness and encourage customer engagement.",
      plan: [
        ["Target audience", "Local coffee lovers, ages 18–35"],
        ["Platforms", "Facebook & Instagram"],
        ["Campaign duration", "30 days"],
        ["Content frequency", "4–5 posts weekly"],
        ["Content types", "Photos, reels, offers, stories"],
        ["Main CTA", "Visit us / send a message"]
      ],
      pillars: [
        ["Product promotion", 30],
        ["Educational content", 20],
        ["Entertainment", 20],
        ["Customer engagement", 20],
        ["Brand awareness", 10]
      ]
    }
  };

  /* ------------------------------------------------------
     Small helpers
     ------------------------------------------------------ */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ------------------------------------------------------
     Footer year
     ------------------------------------------------------ */
  $("#year").textContent = new Date().getFullYear();

  /* ------------------------------------------------------
     Mobile menu
     ------------------------------------------------------ */
  var nav = $("#nav");
  var menuToggle = $("#menuToggle");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuToggle.addEventListener("click", function () {
    setMenu(!nav.classList.contains("is-open"));
  });
  $$("a", nav).forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ------------------------------------------------------
     Scroll progress bar + back-to-top visibility
     ------------------------------------------------------ */
  var progress = $("#scrollProgress");
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------
     Highlight the current section in the nav
     ------------------------------------------------------ */
  var navLinks = $$('a[href^="#"]', nav).filter(function (a) { return !a.classList.contains("nav-cta"); });
  var sectionMap = {};
  navLinks.forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    var el = document.getElementById(id);
    if (el) sectionMap[id] = a;
  });

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove("is-current"); });
          var link = sectionMap[entry.target.id];
          if (link) link.classList.add("is-current");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(sectionMap).forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  /* ------------------------------------------------------
     Typing effect in the hero
     ------------------------------------------------------ */
  var typedEl = $("#typed");
  var phrases = [
    "content strategy",
    "Facebook & Instagram pages",
    "promotional post design",
    "content calendars",
    "community building",
    "performance reports"
  ];

  if (prefersReducedMotion) {
    typedEl.textContent = phrases[0];
  } else {
    var pIndex = 0, cIndex = 0, deleting = false;
    (function tick() {
      var word = phrases[pIndex];
      cIndex += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, cIndex);
      var delay = deleting ? 35 : 75;
      if (!deleting && cIndex === word.length) { delay = 1600; deleting = true; }
      else if (deleting && cIndex === 0) { deleting = false; pIndex = (pIndex + 1) % phrases.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* ------------------------------------------------------
     Count-up numbers (monthly performance snapshot)
     The final value is already in the HTML, so it still shows without JS.
     ------------------------------------------------------ */
  function animateCount(el) {
    var target = parseFloat(el.dataset.target);
    var prefix = el.dataset.prefix || "";
    var suffix = el.dataset.suffix || "";
    var duration = 1400;
    var start = null;
    function frame(ts) {
      if (start === null) start = ts;
      var t = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  var counters = $$(".stat-num");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var counterObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { counterObs.observe(c); });
  }

  /* ------------------------------------------------------
     Reusable tab behaviour (skills tabs + works filters)
     ------------------------------------------------------ */
  function setupTabs(tabList, tabSelector, activate) {
    var tabs = $$(tabSelector, tabList);

    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      activate(tab);
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
  }

  // Skills
  setupTabs($("#skillTabs"), ".tab", function (tab) {
    $$(".tab-panel").forEach(function (p) { p.hidden = p.id !== tab.getAttribute("aria-controls"); });
  });

  // Selected works
  setupTabs($("#workFilters"), ".filter", function (tab) {
    $$(".works-grid").forEach(function (g) { g.hidden = g.id !== tab.dataset.target; });
  });

  /* ------------------------------------------------------
     Image lightbox
     ------------------------------------------------------ */
  var lightbox = $("#lightbox");
  var lightboxImg = $("#lightboxImg");
  var lightboxCaption = $("#lightboxCaption");

  $$(".work-img").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = $("img", btn);
      lightboxImg.src = btn.dataset.full;
      lightboxImg.alt = img ? img.alt : "";
      lightboxCaption.textContent = btn.dataset.caption || "";
      lightbox.showModal();
    });
  });
  $("#lightboxClose").addEventListener("click", function () { lightbox.close(); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) lightbox.close(); });

  /* ------------------------------------------------------
     Project details pop-up
     ------------------------------------------------------ */
  var modal = $("#projectModal");
  var modalTitle = $("#modalTitle");
  var modalBody = $("#modalBody");

  function renderProject(p) {
    var html = '<h4>Objective</h4><p>' + esc(p.objective) + '</p>';

    if (p.deliverables) {
      html += '<h4>Design deliverables</h4><ul class="bullets">' +
        p.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>";
    }
    if (p.caption) {
      html += '<h4>Facebook caption</h4><div class="caption-box" id="captionText">' + esc(p.caption) + "</div>" +
        '<button class="btn btn-small copy-btn" id="copyCaption" type="button">Copy caption</button>';
    }
    if (p.plan) {
      html += '<h4>Campaign plan</h4><table><tbody>' +
        p.plan.map(function (r) { return "<tr><th scope='row'>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") +
        "</tbody></table>";
    }
    if (p.pillars) {
      html += "<h4>Content pillars</h4>" + p.pillars.map(function (r) {
        return '<div class="pillar"><div class="pillar-top"><span>' + esc(r[0]) + "</span><span>" + r[1] +
          '%</span></div><div class="bar"><i style="width:' + r[1] + '%"></i></div></div>';
      }).join("");
    }
    return html;
  }

  $$("[data-project]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var p = PROJECTS[btn.dataset.project];
      if (!p) return;
      modalTitle.textContent = p.title;
      modalBody.innerHTML = renderProject(p);

      var copyBtn = $("#copyCaption");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          var text = p.caption;
          var done = function () {
            copyBtn.textContent = "Copied";
            setTimeout(function () { copyBtn.textContent = "Copy caption"; }, 1800);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done);
          } else {
            var ta = document.createElement("textarea");
            ta.value = text; document.body.appendChild(ta); ta.select();
            try { document.execCommand("copy"); done(); } catch (err) { /* ignore */ }
            document.body.removeChild(ta);
          }
        });
      }
      modal.showModal();
    });
  });
  $("#modalClose").addEventListener("click", function () { modal.close(); });
  modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });

  /* ------------------------------------------------------
     Showcase video: play button overlay
     ------------------------------------------------------ */
  var video = $("#showcaseVideo");
  var playBtn = $("#playBtn");
  if (video && playBtn) {
    playBtn.addEventListener("click", function () { video.play(); });
    video.addEventListener("play", function () { playBtn.classList.add("is-hidden"); });
    video.addEventListener("pause", function () { playBtn.classList.remove("is-hidden"); });
    video.addEventListener("ended", function () { playBtn.classList.remove("is-hidden"); });
    // Pause the video when it scrolls out of view
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (!e.isIntersecting && !video.paused) video.pause(); });
      }, { threshold: 0.2 }).observe(video);
    }
  }

  /* ------------------------------------------------------
     Contact form: validates, then opens email or WhatsApp
     ------------------------------------------------------ */
  var form = $("#contactForm");
  var note = $("#formNote");

  function showError(input, message) {
    var out = $('.error[data-for="' + input.id + '"]');
    if (out) out.textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validate() {
    var ok = true;
    var name = $("#cf-name"), email = $("#cf-email"), msg = $("#cf-message");

    showError(name, name.value.trim() ? "" : "Please enter your name.");
    if (!name.value.trim()) ok = false;

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    showError(email, emailOk ? "" : "Please enter a valid email address.");
    if (!emailOk) ok = false;

    var msgOk = msg.value.trim().length >= 10;
    showError(msg, msgOk ? "" : "Please write at least 10 characters.");
    if (!msgOk) ok = false;

    return ok;
  }

  function buildText() {
    return "Hello Mahabubul,\n\n" + $("#cf-message").value.trim() +
      "\n\nService needed: " + $("#cf-service").value +
      "\nName: " + $("#cf-name").value.trim() +
      "\nEmail: " + $("#cf-email").value.trim();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    note.textContent = "";
    if (!validate()) return;
    var subject = "Portfolio enquiry: " + $("#cf-service").value;
    window.location.href = "mailto:" + CONTACT.email +
      "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(buildText());
    note.textContent = "Your email app should open with the message ready to send.";
  });

  $("#sendWhatsapp").addEventListener("click", function () {
    note.textContent = "";
    if (!validate()) return;
    window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent(buildText()), "_blank", "noopener");
    note.textContent = "WhatsApp should open with your message ready to send.";
  });

  $$("#contactForm input, #contactForm textarea").forEach(function (el) {
    el.addEventListener("input", function () { if (el.getAttribute("aria-invalid") === "true") validate(); });
  });
})();
