/* =====================================================
   共通ユーティリティ
===================================================== */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => scope.querySelectorAll(selector);

/* =====================================================
   AOS 初期化（安全）
===================================================== */
if (typeof AOS !== "undefined") {
  AOS.init({
    once: true,
    duration: 800,
    easing: "ease-out-cubic",
    offset: 80,
  });
}

/* =====================================================
   パーティクル（particles.js）
===================================================== */
if (typeof particlesJS !== "undefined") {
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 60,
        density: { enable: true, value_area: 800 }
      },
      color: { value: "#5ddcff" },
      shape: { type: "circle" },
      opacity: {
        value: 0.5,
        random: false
      },
      size: {
        value: 3,
        random: true
      },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#5ddcff",
        opacity: 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        out_mode: "out"
      }
    },
    interactivity: {
      events: {
        onhover: { enable: true, mode: "grab" },
        resize: true
      }
    },
    retina_detect: true
  });
}

/* =====================================================
   統計カウントアップ
===================================================== */
const counters = $$(".stat-number");

const countUp = (el) => {
  if (el.dataset.done === "true") return;
  el.dataset.done = "true";

  const target = parseFloat(el.dataset.target);
  const isFloat = target % 1 !== 0;
  let current = 0;
  const duration = 1500;
  const startTime = performance.now();

  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    current = target * progress;

    el.textContent = isFloat
      ? current.toFixed(1)
      : Math.floor(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  };

  requestAnimationFrame(update);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach(el => counterObserver.observe(el));

/* =====================================================
   FAQ 開閉（アニメーション）
===================================================== */
$$(".faq-item").forEach(item => {
  const answer = $(".faq-answer", item);

  item.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    $$(".faq-item.open").forEach(i => {
      i.classList.remove("open");
      $(".faq-answer", i).style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
    }
  });
});

/* =====================================================
   コマンド検索
===================================================== */
const searchInput = $("#commandSearch");
const commandItems = $$(".command-item");
const noResult = $("#noCommandResult");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    commandItems.forEach(cmd => {
      const match = cmd.textContent.toLowerCase().includes(keyword);
      cmd.style.display = match ? "block" : "none";
      if (match) visibleCount++;
    });

    if (noResult) {
      noResult.style.display = visibleCount === 0 ? "block" : "none";
    }
  });
}

/* =====================================================
   トップへ戻るボタン
===================================================== */
const backToTop = $("#backToTop");

if (backToTop) {
  backToTop.style.opacity = 0;
  backToTop.style.pointerEvents = "none";

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.style.opacity = 1;
      backToTop.style.pointerEvents = "auto";
    } else {
      backToTop.style.opacity = 0;
      backToTop.style.pointerEvents = "none";
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* =====================================================
   ページ読み込み完了処理
===================================================== */
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});