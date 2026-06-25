const features = [
  {
    icon: "⚡",
    bg: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    accent: "#f5576c",
    title: "Fast Performance",
    meta: "Updated · 2 days ago",
    desc: "Tối ưu hóa tốc độ tải trang và phản hồi tức thì cho mọi tương tác.",
    tags: ["Speed", "Optimized", "CDN"],
    rating: "★ 4.9 (1.2k)",
    stats: [
      { label: "Load", value: "99ms" },
      { label: "Score", value: "98" },
      { label: "Cached", value: "100%" },
    ],
    bullets: [
      "Edge caching toàn cầu trên 200+ điểm",
      "Auto image optimization & WebP",
      "Lazy loading thông minh theo viewport",
    ],
    progressLabel: "Performance Score",
    progressValue: 92,
    chart: [40, 65, 50, 80, 70, 95, 88],
    chartLabel: "Last 7 days",
    quote: "Tốc độ tăng gấp 3 lần sau khi chuyển sang nền tảng này.",
    quoteAuthor: "Minh Tran · CTO @ Acme",
    avatars: ["#f87171", "#fbbf24", "#34d399", "#60a5fa", "#a78bfa"],
    usedBy: "12.4k teams",
  },
  {
    icon: "🔒",
    bg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    accent: "#0ea5e9",
    title: "Secure & Safe",
    meta: "Enterprise grade",
    desc: "Bảo mật dữ liệu hàng đầu với mã hóa end-to-end và xác thực nhiều lớp.",
    tags: ["E2E", "2FA", "GDPR"],
    rating: "★ 4.8 (980)",
    stats: [
      { label: "Uptime", value: "99.9%" },
      { label: "Audits", value: "ISO" },
      { label: "Breach", value: "0" },
    ],
    bullets: [
      "Mã hóa AES-256 end-to-end",
      "Xác thực 2FA & biometric",
      "Tuân thủ GDPR, SOC2, HIPAA",
    ],
    progressLabel: "Security Level",
    progressValue: 98,
    chart: [70, 75, 80, 85, 90, 92, 98],
    chartLabel: "Threats blocked / day",
    quote: "Hệ thống bảo mật giúp chúng tôi đạt chứng nhận SOC2 trong 2 tháng.",
    quoteAuthor: "Lan Pham · CISO @ Globex",
    avatars: ["#60a5fa", "#34d399", "#f472b6", "#fbbf24", "#a78bfa"],
    usedBy: "8.7k enterprises",
  },
  {
    icon: "🎨",
    bg: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    accent: "#10b981",
    title: "Easy to Use",
    meta: "Loved by users",
    desc: "Giao diện thân thiện, trực quan giúp bạn dễ dàng làm quen và sử dụng.",
    tags: ["UI/UX", "Intuitive"],
    rating: "★ 5.0 (2.1k)",
    stats: [
      { label: "Onboard", value: "2 min" },
      { label: "NPS", value: "72" },
      { label: "Retention", value: "94%" },
    ],
    bullets: [
      "Drag & drop không cần code",
      "Templates dựng sẵn 100+ mẫu",
      "Hỗ trợ đa ngôn ngữ realtime",
    ],
    progressLabel: "User Satisfaction",
    progressValue: 96,
    chart: [55, 60, 70, 78, 82, 90, 96],
    chartLabel: "User onboarding rate",
    quote: "Team marketing tự dựng landing page chỉ trong 30 phút.",
    quoteAuthor: "Hoa Le · Head of Growth @ Initech",
    avatars: ["#34d399", "#60a5fa", "#fbbf24", "#f472b6", "#a78bfa"],
    usedBy: "24.1k creators",
  },
];

const cards = [
  {
    icon: "🚀",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    ribbon: "Best Seller",
    tag: "Starter",
    title: "Starter Plan",
    desc: "Phù hợp cho người mới bắt đầu, đầy đủ tính năng cơ bản.",
    price: "$9",
    period: "/mo",
    features: ["10 Projects", "Basic Support", "1 GB Storage"],
    category: "popular",
  },
  {
    icon: "⭐",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    ribbon: "Hot",
    tag: "Pro",
    title: "Pro Plan",
    desc: "Bộ công cụ chuyên nghiệp dành cho team đang phát triển.",
    price: "$29",
    period: "/mo",
    features: ["Unlimited Projects", "Priority Support", "50 GB Storage", "Advanced Analytics"],
    category: "pro",
  },
  {
    icon: "💎",
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    ribbon: "Premium",
    tag: "Business",
    title: "Business Plan",
    desc: "Giải pháp toàn diện với khả năng mở rộng không giới hạn.",
    price: "$79",
    period: "/mo",
    features: ["Everything in Pro", "Team Collaboration", "Custom Domain", "API Access"],
    category: "pro",
  },
  {
    icon: "🏆",
    gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    ribbon: "Enterprise",
    tag: "Enterprise",
    title: "Enterprise",
    desc: "Tùy chỉnh sâu, hỗ trợ ưu tiên 24/7 cho doanh nghiệp lớn.",
    price: "Custom",
    period: "",
    features: ["Dedicated Manager", "SLA 99.99%", "On-premise Option"],
    category: "popular",
  },
];

function renderFeatures() {
  const list = document.getElementById("featureList");
  list.innerHTML = features
    .map(
      (f) => `
      <div class="feature-frame" style="--accent: ${f.accent}">
        <div class="feature-head">
          <div class="feature-img" style="--bg: ${f.bg}">${f.icon}</div>
          <div class="feature-info">
            <h3 class="feature-title">${f.title}</h3>
            <span class="feature-meta">${f.meta}</span>
          </div>
        </div>
        <p class="feature-desc">${f.desc}</p>
        <div class="feature-stats">
          ${f.stats
            .map(
              (s) => `
            <div class="feature-stat">
              <span class="feature-stat-value">${s.value}</span>
              <span class="feature-stat-label">${s.label}</span>
            </div>
          `
            )
            .join("")}
        </div>
        <ul class="feature-bullets">
          ${f.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
        <div class="feature-bar">
          <div class="feature-bar-head">
            <span>${f.progressLabel}</span>
            <span>${f.progressValue}%</span>
          </div>
          <div class="feature-bar-track">
            <div class="feature-bar-fill" style="width: ${f.progressValue}%"></div>
          </div>
        </div>
        <div class="feature-chart">
          <div class="feature-chart-head">
            <span>${f.chartLabel}</span>
            <span class="feature-chart-trend">↗ +24%</span>
          </div>
          <div class="feature-chart-bars">
            ${f.chart
              .map(
                (v) => `<div class="chart-bar" style="height: ${v}%"></div>`
              )
              .join("")}
          </div>
          <div class="feature-chart-axis">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>
        <div class="feature-quote">
          <p>"${f.quote}"</p>
          <span class="feature-quote-author">— ${f.quoteAuthor}</span>
        </div>
        <div class="feature-usedby">
          <div class="feature-avatars">
            ${f.avatars
              .map(
                (c) => `<span class="avatar" style="background: ${c}"></span>`
              )
              .join("")}
          </div>
          <span class="feature-usedby-text">Used by <strong>${f.usedBy}</strong></span>
        </div>
        <div class="feature-tags">
          ${f.tags.map((t) => `<span class="feature-tag">#${t}</span>`).join("")}
        </div>
        <div class="feature-actions">
          <button class="feature-btn primary">Try it free</button>
          <button class="feature-btn ghost">Watch demo</button>
        </div>
        <div class="feature-footer">
          <span class="feature-rating">${f.rating}</span>
          <a href="#" class="feature-link">Learn more →</a>
        </div>
      </div>
    `
    )
    .join("");

  const progress = document.getElementById("featureProgress");
  progress.innerHTML = features
    .map((_, i) => `<span class="dot${i === 0 ? " active" : ""}"></span>`)
    .join("");
}

function setupFeatureScroll() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  mm.add("(max-width: 768px)", () => {
    const pinEl = document.querySelector(".features-pin");
    const headEl = pinEl.querySelector(".section-head");
    const progressEl = pinEl.querySelector(".feature-progress");
    const stageEl = document.getElementById("featureList");
    const frames = gsap.utils.toArray(".feature-frame");
    const dots = gsap.utils.toArray("#featureProgress .dot");

    const MIN_HOLD = 60;
    let scrollRanges = [];
    let total = 0;
    let currentIdx = 0;

    const measure = () => {
      stageEl.style.height = "";
      const pinRect = pinEl.getBoundingClientRect();
      const stageRect = stageEl.getBoundingClientRect();
      const stageTop = stageRect.top - pinRect.top;
      const bottomBuffer = 40;
      const stageH = Math.max(window.innerHeight - stageTop - bottomBuffer, 320);
      stageEl.style.height = `${stageH}px`;
      scrollRanges = frames.map((f) =>
        Math.max(MIN_HOLD, f.scrollHeight - stageH)
      );
      total = scrollRanges.reduce((a, b) => a + b, 0);
    };

    measure();

    gsap.set(frames, { autoAlpha: 0, y: 0 });
    gsap.set(frames[0], { autoAlpha: 1 });

    const setActiveDot = (i) => {
      dots.forEach((d, idx) => d.classList.toggle("active", idx === i));
    };

    const update = (scrollPx) => {
      let acc = 0;
      let targetIdx = frames.length - 1;
      let localPx = scrollRanges[frames.length - 1];

      for (let i = 0; i < frames.length; i++) {
        const range = scrollRanges[i];
        const local = scrollPx - acc;
        if (local <= range) {
          targetIdx = i;
          localPx = Math.max(0, local);
          break;
        }
        acc += range;
      }

      const contentRange = Math.max(
        0,
        frames[targetIdx].scrollHeight - stageEl.clientHeight
      );
      gsap.set(frames[targetIdx], { y: -Math.min(localPx, contentRange) });

      if (targetIdx !== currentIdx) {
        const prev = currentIdx;
        currentIdx = targetIdx;
        gsap.to(frames[prev], {
          autoAlpha: 0,
          duration: 0.15,
          overwrite: true,
        });
        gsap.to(frames[targetIdx], {
          autoAlpha: 1,
          duration: 0.15,
          overwrite: true,
        });
        setActiveDot(targetIdx);
      }
    };

    ScrollTrigger.create({
      trigger: ".features",
      start: "top top",
      end: () => `+=${total}`,
      pin: ".features-pin",
      invalidateOnRefresh: true,
      onRefresh: () => {
        measure();
      },
      onUpdate: (self) => {
        update(self.progress * total);
      },
    });
  });
}

function renderCards(filter = "all") {
  const list = document.getElementById("cardList");
  const filtered = filter === "all" ? cards : cards.filter((c) => c.category === filter);
  list.innerHTML = filtered
    .map(
      (c) => `
      <div class="card">
        <div class="card-cover" style="background: ${c.gradient}">
          <span class="card-ribbon">${c.ribbon}</span>
          <span>${c.icon}</span>
        </div>
        <div class="card-body">
          <span class="card-tag">${c.tag}</span>
          <h3 class="card-title">${c.title}</h3>
          <p class="card-desc">${c.desc}</p>
          <ul class="card-features">
            ${c.features.map((feat) => `<li>${feat}</li>`).join("")}
          </ul>
          <div class="card-footer">
            <span class="card-price">${c.price}<small>${c.period}</small></span>
            <button class="card-btn" data-title="${c.title}">Choose →</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  list.querySelectorAll(".card-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      alert(`Bạn đã chọn: ${e.target.dataset.title}`);
    });
  });
}

document.getElementById("ctaBtn").addEventListener("click", () => {
  document.querySelector(".features").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("#cardTabs .tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll("#cardTabs .tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderCards(tab.dataset.tab);
  });
});

renderFeatures();
renderCards();
setupFeatureScroll();
