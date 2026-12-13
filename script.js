/**
 * ==========================================================================
 * HAPPY BIRTHDAY ANH NGUYỄN ĐỨC HIỂN — GIÁM ĐỐC ĐƠN VỊ FHM.EMU
 * Interactive AI Copilot, Web Audio Synth, Fireworks/Confetti & 3D Hologram
 * ==========================================================================
 */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
   * 1. HỆ THỐNG ÂM THANH: PHÁT FILE "Happy Birthday Remix.mp3" TRONG THƯ MỤC
   *    + Hiệu ứng âm thanh tương tác nhẹ khi chạm nút / bắn pháo hoa
   * ------------------------------------------------------------------------ */
  class BirthdayAudioEngine {
    constructor(audioEl) {
      this.audioEl = audioEl;
      this.ctx = null;
      this.isPlaying = false;

      if (this.audioEl) {
        this.audioEl.volume = 1.0;
        this.audioEl.loop = true;

        this.audioEl.addEventListener("play", () => {
          this.isPlaying = true;
          if (typeof syncMusicButtonUI === "function") {
            syncMusicButtonUI(true);
          }
        });

        this.audioEl.addEventListener("pause", () => {
          this.isPlaying = false;
          if (typeof syncMusicButtonUI === "function") {
            syncMusicButtonUI(false);
          }
        });
      }
    }

    initSfx() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }

    playShortTone(freq, startTime, duration, volume = 0.08, type = "triangle") {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    }

    playPopSound() {
      this.initSfx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.playShortTone(659.25, now, 0.08, 0.06, "sine");
      this.playShortTone(987.77, now + 0.045, 0.11, 0.06, "triangle");
    }

    playCelebrationFanfare() {
      this.initSfx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const chord = [523.25, 659.25, 783.99, 1046.5];
      chord.forEach((f, idx) => {
        this.playShortTone(f, now + idx * 0.05, 0.3, 0.07, "triangle");
      });
    }

    startMelody() {
      if (!this.audioEl) return;
      const playPromise = this.audioEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            this.isPlaying = true;
            if (typeof syncMusicButtonUI === "function") {
              syncMusicButtonUI(true);
            }
          })
          .catch(() => {
            // Trình duyệt di động chờ thao tác chạm trực tiếp của người dùng
            this.isPlaying = false;
            if (typeof syncMusicButtonUI === "function") {
              syncMusicButtonUI(false);
            }
          });
      } else {
        this.isPlaying = true;
      }
    }

    stopMelody() {
      if (!this.audioEl) return;
      this.audioEl.pause();
      this.isPlaying = false;
    }

    toggle() {
      if (!this.audioEl) return false;
      if (!this.audioEl.paused) {
        this.stopMelody();
        return false;
      } else {
        this.startMelody();
        return true;
      }
    }
  }

  const bgMusicEl = document.getElementById("bg-music");
  const audioEngine = new BirthdayAudioEngine(bgMusicEl);

  /* ------------------------------------------------------------------------
   * 2. NEURAL AI NETWORK BACKGROUND & FIREWORKS / CONFETTI FX CANVAS
   * ------------------------------------------------------------------------ */
  const bgCanvas = document.getElementById("bg-canvas");
  const fxCanvas = document.getElementById("fx-canvas");
  const bgCtx = bgCanvas.getContext("2d");
  const fxCtx = fxCanvas.getContext("2d");

  let width = window.innerWidth;
  let height = window.innerHeight;
  let neuralNodes = [];
  let particles = [];
  let rockets = [];
  let shockwaves = [];

  const COLORS = ["#3b82f6", "#60a5fa", "#8b5cf6", "#a855f7", "#38bdf8", "#e879f9", "#ffffff"];

  function resizeCanvases() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    [bgCanvas, fxCanvas].forEach((c) => {
      c.width = width * dpr;
      c.height = height * dpr;
      const ctx = c.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });

    initNeuralNodes();
  }

  function initNeuralNodes() {
    const count = width < 640 ? 24 : 46;
    neuralNodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 1.8 + 1,
      hue: Math.random() > 0.5 ? "rgba(56, 189, 248, 0.7)" : "rgba(167, 139, 250, 0.7)"
    }));
  }

  function burstConfetti(originX = width / 2, originY = height * 0.35, count = 55) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 7.5 + 2.2;
      particles.push({
        x: originX,
        y: originY,
        prevX: originX,
        prevY: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        gravity: 0.13,
        drag: 0.985,
        size: Math.random() * 6 + 3.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
        spin: (Math.random() - 0.5) * 11,
        alpha: 1,
        decay: Math.random() * 0.012 + 0.008,
        shape: Math.random() > 0.35 ? "rect" : "circle"
      });
    }
  }

  function explodeFireworkShell(x, y) {
    const mainColor = COLORS[Math.floor(Math.random() * (COLORS.length - 1))];
    const subColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    const sparkCount = width < 640 ? 52 : 82;

    shockwaves.push({
      x,
      y,
      r: 4,
      maxR: width < 640 ? 64 : 95,
      color: mainColor,
      alpha: 0.85
    });

    for (let i = 0; i < sparkCount; i++) {
      const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.12;
      const speed = Math.random() * 6.4 + 2.4;
      particles.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.075,
        drag: 0.972,
        size: Math.random() * 2.8 + 1.8,
        color: i % 3 === 0 ? subColor : mainColor,
        rotation: 0,
        spin: 0,
        alpha: 1,
        decay: Math.random() * 0.013 + 0.009,
        shape: "spark"
      });
    }
  }

  function shootSkyrocket(targetX, targetY) {
    const startX = targetX + (Math.random() - 0.5) * 70;
    const startY = height + 10;
    const flightFrames = 32;
    rockets.push({
      x: startX,
      y: startY,
      prevX: startX,
      prevY: startY,
      vx: (targetX - startX) / flightFrames,
      vy: (targetY - startY) / flightFrames,
      targetY,
      color: COLORS[Math.floor(Math.random() * (COLORS.length - 1))]
    });
  }

  function launchGrandFireworks() {
    if (document.hidden) return;
    const spots = [
      [width * (0.18 + Math.random() * 0.12), height * (0.18 + Math.random() * 0.14)],
      [width * (0.44 + Math.random() * 0.12), height * (0.14 + Math.random() * 0.14)],
      [width * (0.70 + Math.random() * 0.14), height * (0.18 + Math.random() * 0.15)]
    ];
    spots.forEach(([x, y], idx) => {
      window.setTimeout(() => {
        shootSkyrocket(x, y);
      }, idx * 210);
    });
  }

  // Tự động bắn pháo hoa mỗi 5 giây
  window.setInterval(() => {
    launchGrandFireworks();
  }, 5000);

  function renderLoop() {
    bgCtx.clearRect(0, 0, width, height);
    const linkDist = width < 640 ? 95 : 135;

    for (let i = 0; i < neuralNodes.length; i++) {
      const n = neuralNodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      bgCtx.beginPath();
      bgCtx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      bgCtx.fillStyle = n.hue;
      bgCtx.fill();

      for (let j = i + 1; j < neuralNodes.length; j++) {
        const m = neuralNodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.18;
          bgCtx.beginPath();
          bgCtx.moveTo(n.x, n.y);
          bgCtx.lineTo(m.x, m.y);
          bgCtx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
          bgCtx.lineWidth = 0.8;
          bgCtx.stroke();
        }
      }
    }

    fxCtx.clearRect(0, 0, width, height);

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.prevX = r.x;
      r.prevY = r.y;
      r.x += r.vx;
      r.y += r.vy;

      fxCtx.save();
      fxCtx.strokeStyle = r.color;
      fxCtx.lineWidth = 3;
      fxCtx.lineCap = "round";
      fxCtx.beginPath();
      fxCtx.moveTo(r.prevX, r.prevY);
      fxCtx.lineTo(r.x, r.y);
      fxCtx.stroke();

      fxCtx.fillStyle = "#ffffff";
      fxCtx.beginPath();
      fxCtx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();

      if (r.y <= r.targetY) {
        explodeFireworkShell(r.x, r.y);
        rockets.splice(i, 1);
      }
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += (sw.maxR - sw.r) * 0.16;
      sw.alpha -= 0.045;
      if (sw.alpha <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = sw.alpha;
      fxCtx.strokeStyle = sw.color;
      fxCtx.lineWidth = 2;
      fxCtx.beginPath();
      fxCtx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      fxCtx.stroke();
      fxCtx.restore();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.prevX = p.x;
      p.prevY = p.y;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > height + 40) {
        particles.splice(i, 1);
        continue;
      }

      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.alpha);

      if (p.shape === "spark") {
        fxCtx.strokeStyle = p.color;
        fxCtx.lineWidth = p.size;
        fxCtx.lineCap = "round";
        fxCtx.beginPath();
        fxCtx.moveTo(p.prevX, p.prevY);
        fxCtx.lineTo(p.x, p.y);
        fxCtx.stroke();
      } else {
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate((p.rotation * Math.PI) / 180);
        fxCtx.fillStyle = p.color;
        if (p.shape === "rect") {
          fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        } else {
          fxCtx.beginPath();
          fxCtx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          fxCtx.fill();
        }
      }
      fxCtx.restore();
    }

    requestAnimationFrame(renderLoop);
  }

  window.addEventListener("resize", resizeCanvases);
  resizeCanvases();
  requestAnimationFrame(renderLoop);

  /* ------------------------------------------------------------------------
   * 3. MÀN HÌNH LAUNCH & NÚT ĐIỀU KHIỂN NHẠC / PHÁO HOA
   * ------------------------------------------------------------------------ */
  const launchOverlay = document.getElementById("launch-overlay");
  const btnLaunch = document.getElementById("btn-launch");
  const btnMusic = document.getElementById("btn-music");
  const musicIcon = document.getElementById("music-icon");
  const btnFireworks = document.getElementById("btn-fireworks");

  function syncMusicButtonUI(playing) {
    btnMusic.setAttribute("aria-pressed", String(playing));
    musicIcon.textContent = playing ? "🔊" : "🔇";
  }

  btnLaunch.addEventListener("click", () => {
    launchOverlay.classList.add("is-hidden");
    audioEngine.startMelody();
    syncMusicButtonUI(true);
    launchGrandFireworks();
  });

  btnMusic.addEventListener("click", () => {
    const playing = audioEngine.toggle();
    syncMusicButtonUI(playing);
  });

  btnFireworks.addEventListener("click", () => {
    audioEngine.playCelebrationFanfare();
    launchGrandFireworks();
  });

  /* ------------------------------------------------------------------------
   * 4. HIỆU ỨNG HOLOGRAM 3D NGHIÊNG KHUNG ẢNH SẾP (PC MOUSE & MOBILE TOUCH)
   * ------------------------------------------------------------------------ */
  const tiltCard = document.getElementById("tilt-card");

  function applyTilt(clientX, clientY) {
    const rect = tiltCard.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    const rotY = x * 14;
    const rotX = -y * 12;
    tiltCard.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  }

  function resetTilt() {
    tiltCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }

  tiltCard.addEventListener("mousemove", (e) => applyTilt(e.clientX, e.clientY));
  tiltCard.addEventListener("mouseleave", resetTilt);
  tiltCard.addEventListener("touchmove", (e) => {
    if (e.touches.length === 1) {
      applyTilt(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });
  tiltCard.addEventListener("touchend", resetTilt);
  tiltCard.addEventListener("click", (e) => {
    audioEngine.playPopSound();
    burstConfetti(e.clientX || width / 2, e.clientY || height * 0.35, 38);
  });

  /* ------------------------------------------------------------------------
   * 5. XIA-GEHIHI: TRỢ LÝ AI TẠO LỜI CHÚC THÔNG MINH
   * ------------------------------------------------------------------------ */
  const aiChatBody = document.getElementById("ai-chat-body");
  const aiPromptForm = document.getElementById("ai-prompt-form");
  const aiCustomInput = document.getElementById("ai-custom-input");
  const aiSendBtn = document.getElementById("ai-send-btn");
  const aiLatencyEl = document.getElementById("ai-latency");
  const aiModelNameEl = document.getElementById("ai-model-name");
  const btnClearChat = document.getElementById("btn-clear-chat");
  const promptChips = document.querySelectorAll(".prompt-chip");

  const INITIAL_WELCOME_HTML =
    'Xin chào! Mình là <strong>Xia-Gehihi</strong> của đại gia đình <strong>FHM.EMU</strong>. Hãy chọn nhanh một chủ đề bên dưới hoặc nhập tên bạn / ý tưởng bất kỳ <em>(VD: "Team US chúc Sếp thắng lớn", "Làm thơ công nghệ tặng Anh Hiển")</em> để mình sáng tác lời chúc độc bản nhé! ✨';

  const PRESET_PROMPTS = {
    vision: {
      question: "Hãy viết lời chúc tầm nhìn AI-First Leader dành cho Anh Nguyễn Đức Hiển!",
      aiPrompt:
        "Hãy sáng tác một lời chúc mừng sinh nhật thật ấn tượng, truyền cảm hứng dành cho Anh Nguyễn Đức Hiển — Giám đốc đơn vị FHM.EMU, người rất yêu thích ứng dụng AI trong công việc và dẫn dắt đội ngũ lập trình sản xuất phần mềm cho thị trường Mỹ và châu Âu.",
      fallback:
        "🤖 [Xia-Gehihi Analysis Complete]\n\nChúc mừng sinh nhật **Anh Nguyễn Đức Hiển** — vị Giám đốc tiên phong đưa sức mạnh AI vào từng quy trình sản xuất phần mềm tại **FHM.EMU**!\n\nTuổi mới chúc Anh luôn tràn đầy cảm hứng công nghệ, mọi quyết định và câu prompt chiến lược đều chuẩn xác như mô hình AI thế hệ mới nhất, đưa sản phẩm phần mềm của FHM.EMU tỏa sáng tại thị trường Mỹ và châu Âu! 🚀🧡"
    },
    code: {
      question: "Review 'Source Code' tuổi mới của Sếp Hiển giúp anh em với!",
      aiPrompt:
        "Hãy viết một bản 'Code Review' hài hước, sáng tạo kiểu lập trình viên (chấm điểm AI Workflow, chất lượng bàn giao cho khách hàng Mỹ & châu Âu, Zero Bug, Uptime sức khỏe, Hạnh phúc) để chúc mừng sinh nhật Sếp Nguyễn Đức Hiển — Giám đốc FHM.EMU.",
      fallback:
        "✅ Code Review: **Nguyen_Duc_Hien_v2026.ts** — LGTM (100/100)!\n\n• AI Productivity: 1000% — Prompt một phát, cả team tăng tốc vượt bậc.\n• Global Quality: Chuẩn Enterprise cho khách hàng Mỹ 🇺🇸 & châu Âu 🇪🇺.\n• Bugs & Stress: Đã refactor về 0.\n• Output tuổi mới: Sức khỏe dồi dào + Gia đình hạnh phúc + FHM.EMU bứt phá rực rỡ! 💻✨"
    },
    poem: {
      question: "Hãy sáng tác một bài thơ công nghệ & AI tặng sinh nhật Anh Hiển!",
      aiPrompt:
        "Hãy sáng tác một bài thơ 8 câu gieo vần thật hay, vui tươi, mang đậm chất lập trình phần mềm, AI, thị trường Mỹ - châu Âu và sắc cam FPT để chúc mừng sinh nhật Anh Nguyễn Đức Hiển — Giám đốc FHM.EMU.",
      fallback:
        "🎂 Thơ tặng Sếp Hiển:\n\n\"FHM rạng rỡ sắc cam tươi,\nEMU vững bước khắp muôn nơi.\nMỹ, Âu dự án đều thông suốt,\nCông nghệ, AI — sếp quá cừ!\n\nTuổi mới chúc Anh nhiều thắng lợi,\nCode mượt, triển khai đúng hẹn giờ.\nSức khỏe dồi dào, tâm luôn sáng,\nVạn sự hanh thông, vạn bất ngờ!\" 🧡🤖"
    }
  };

  function generateSmartCustomReply(userText) {
    const lower = userText.toLowerCase();
    if (lower.includes("sức khỏe") || lower.includes("khoẻ") || lower.includes("khỏe")) {
      return `🛡️ [AI Health Booster cho Anh Hiển]\n\nTheo yêu cầu "${userText}": Chúc **Anh Nguyễn Đức Hiển** tuổi mới có hệ miễn dịch chuẩn Enterprise, năng lượng pin luôn 100%, ngủ ngon bất chấp lệch múi giờ Mỹ & châu Âu, thể thao dẻo dai để dẫn dắt **FHM.EMU** đường dài! 💪🧡`;
    }
    if (lower.includes("bia") || lower.includes("nhậu") || lower.includes("tiệc") || lower.includes("100%")) {
      return `🍻 [Party Protocol Activated]\n\nAI đã phân tích từ khóa "${userText}": Hôm nay riêng chúc mừng sinh nhật **Giám đốc Nguyễn Đức Hiển**, mọi deadline tạm gác sang một bên để anh em **FHM.EMU** nâng ly chúc Sếp tuổi mới rực rỡ, vui hết nấc! 🥂🎉`;
    }
    if (lower.includes("dự án") || lower.includes("mỹ") || lower.includes("âu") || lower.includes("khách hàng") || lower.includes("kpi")) {
      return `💎 [FHM.EMU Global Growth Engine]\n\nVới prompt "${userText}": Chúc **Anh Hiển** tuổi mới ký đâu thắng đó, dự án phần mềm cho khách hàng Mỹ & châu Âu mở rộng liên tục, đội ngũ ứng dụng AI siêu mượt, đưa **FHM.EMU** bứt phá ngoạn mục! 🚀🌍`;
    }
    return `✨ [XiaPK1 × Gehihi AI]\n\nTừ cảm hứng "${userText}": Kính chúc **Anh Nguyễn Đức Hiển** — Giám đốc **FHM.EMU** một tuổi mới rực rỡ! Chúc niềm đam mê lập trình và ứng dụng AI luôn mang lại cho Anh thật nhiều niềm vui, chinh phục thêm nhiều dự án lớn tại Mỹ & châu Âu cùng tập thể FHM.EMU! 🤖🎂🧡`;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatSafeAIMessage(rawText) {
    const normalized = rawText.replace(/\bGemini\b/gi, "Gehihi");
    let safe = escapeHtml(normalized);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    return safe;
  }

  let isBusyAI = false;
  let chatHistory = [];

  function setAIControlsDisabled(disabled) {
    isBusyAI = disabled;
    if (aiSendBtn) aiSendBtn.disabled = disabled;
    promptChips.forEach((chip) => {
      chip.disabled = disabled;
    });
  }

  function setAIStatusBadge(online, latencyMs) {
    if (!aiLatencyEl) return;
    if (online) {
      aiLatencyEl.classList.remove("is-offline");
      aiLatencyEl.textContent = latencyMs ? `⚡ ${(latencyMs / 1000).toFixed(1)}s • Gehihi` : "⚡ Gehihi Live";
      aiLatencyEl.title = "Đang kết nối trực tiếp với Gehihi AI";
      if (aiModelNameEl) aiModelNameEl.textContent = "XiaPK1 × Gehihi AI";
    } else {
      aiLatencyEl.classList.add("is-offline");
      aiLatencyEl.textContent = "⚡ Chế độ dự phòng";
      aiLatencyEl.title = "Đang dùng bộ lời chúc thông minh có sẵn của FHM.EMU";
    }
  }

  async function checkAIHealth() {
    if (window.location.protocol === "file:") {
      setAIStatusBadge(false);
      return;
    }
    try {
      const res = await fetch("/api/chat", { method: "GET" });
      if (!res.ok) {
        setAIStatusBadge(false);
        return;
      }
      const info = await res.json();
      setAIStatusBadge(Boolean(info && info.configured));
    } catch {
      setAIStatusBadge(false);
    }
  }

  checkAIHealth();

  function appendUserBubble(text) {
    const row = document.createElement("div");
    row.className = "chat-msg chat-user";

    const avatar = document.createElement("div");
    avatar.className = "chat-avatar";
    avatar.textContent = "🧑‍💻";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";

    const textEl = document.createElement("div");
    textEl.className = "chat-text";
    textEl.textContent = text;

    bubble.appendChild(textEl);
    row.appendChild(avatar);
    row.appendChild(bubble);
    aiChatBody.appendChild(row);
    aiChatBody.scrollTop = aiChatBody.scrollHeight;
  }

  function createThinkingAIBubble() {
    const row = document.createElement("div");
    row.className = "chat-msg chat-ai";

    const avatar = document.createElement("div");
    avatar.className = "chat-avatar";
    avatar.textContent = "🤖";

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";

    const textEl = document.createElement("div");
    textEl.className = "chat-text";
    textEl.innerHTML =
      '<span class="ai-thinking"><span class="thinking-spark">✦</span> Xia-Gehihi đang sáng tác lời chúc<span class="thinking-dots"><i></i><i></i><i></i></span></span>';

    bubble.appendChild(textEl);
    row.appendChild(avatar);
    row.appendChild(bubble);
    aiChatBody.appendChild(row);
    aiChatBody.scrollTop = aiChatBody.scrollHeight;

    return { bubble, textEl };
  }

  function attachBubbleFooter(bubble, plainText, sourceLabel) {
    const footer = document.createElement("div");
    footer.className = "chat-bubble-footer";

    const tag = document.createElement("span");
    tag.className = "chat-source-tag";
    tag.textContent = sourceLabel;

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn-copy-wish";
    copyBtn.textContent = "📋 Sao chép";
    copyBtn.addEventListener("click", async () => {
      const cleanCopy = plainText.replace(/\*\*([^*]+)\*\*/g, "$1");
      try {
        await navigator.clipboard.writeText(cleanCopy);
        copyBtn.textContent = "✔ Đã chép!";
        audioEngine.playPopSound();
        window.setTimeout(() => {
          copyBtn.textContent = "📋 Sao chép";
        }, 1800);
      } catch {
        copyBtn.textContent = "✔ Xong";
      }
    });

    footer.appendChild(tag);
    footer.appendChild(copyBtn);
    bubble.appendChild(footer);
    aiChatBody.scrollTop = aiChatBody.scrollHeight;
  }

  function streamIntoAIBubble(target, content, sourceLabel) {
    const { bubble, textEl } = target;
    let idx = 0;
    const stepSize = content.length > 260 ? 5 : 3;

    const step = () => {
      idx = Math.min(content.length, idx + stepSize);
      const slice = content.slice(0, idx);
      textEl.innerHTML = formatSafeAIMessage(slice);
      aiChatBody.scrollTop = aiChatBody.scrollHeight;

      if (idx < content.length) {
        window.setTimeout(step, 16);
      } else {
        attachBubbleFooter(bubble, content, sourceLabel);
        setAIControlsDisabled(false);
        burstConfetti(width * 0.5, height * 0.45, 34);
      }
    };
    step();
  }

  async function requestGeminiWish(displayQuestion, promptForAI, fallbackReply) {
    if (isBusyAI) return;
    setAIControlsDisabled(true);
    audioEngine.playPopSound();

    appendUserBubble(displayQuestion);
    const aiTarget = createThinkingAIBubble();

    let replyText = "";
    let sourceLabel = "✦ Powered by XiaPK1 × Gehihi AI";

    if (window.location.protocol !== "file:") {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 22000);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: promptForAI,
            history: chatHistory
          }),
          signal: controller.signal
        });
        window.clearTimeout(timeoutId);

        const data = await res.json().catch(() => ({}));
        if (res.ok && data && data.ok && typeof data.reply === "string") {
          replyText = data.reply.trim();
          setAIStatusBadge(true, data.latencyMs);
          chatHistory.push(
            { role: "user", text: promptForAI },
            { role: "model", text: replyText }
          );
          if (chatHistory.length > 10) {
            chatHistory = chatHistory.slice(-10);
          }
        } else {
          setAIStatusBadge(false);
        }
      } catch {
        window.clearTimeout(timeoutId);
        setAIStatusBadge(false);
      }
    } else {
      setAIStatusBadge(false);
    }

    if (!replyText) {
      replyText = fallbackReply;
      sourceLabel = "✦ FHM.EMU Smart Preset";
    }

    streamIntoAIBubble(aiTarget, replyText, sourceLabel);
  }

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (isBusyAI) return;
      const key = chip.getAttribute("data-prompt");
      const item = PRESET_PROMPTS[key];
      if (!item) return;

      requestGeminiWish(item.question, item.aiPrompt, item.fallback);
    });
  });

  aiPromptForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isBusyAI) return;
    const text = aiCustomInput.value.trim();
    if (!text) return;

    aiCustomInput.value = "";
    requestGeminiWish(text, text, generateSmartCustomReply(text));
  });

  if (btnClearChat) {
    btnClearChat.addEventListener("click", () => {
      if (isBusyAI) return;
      chatHistory = [];
      audioEngine.playPopSound();
      aiChatBody.innerHTML = `
        <div class="chat-msg chat-ai">
          <div class="chat-avatar">🤖</div>
          <div class="chat-bubble">
            <div class="chat-text">${INITIAL_WELCOME_HTML}</div>
          </div>
        </div>
      `;
    });
  }

  /* ------------------------------------------------------------------------
   * 6. TERMINAL DEPLOY SIMULATION
   * ------------------------------------------------------------------------ */
  const btnRunDeploy = document.getElementById("btn-run-deploy");
  const terminalLogs = document.getElementById("terminal-logs");
  let isDeploying = false;

  btnRunDeploy.addEventListener("click", () => {
    if (isDeploying) return;
    isDeploying = true;
    audioEngine.playPopSound();
    terminalLogs.innerHTML = "";

    const steps = [
      { cls: "log-info", icon: "⚡", msg: "Initializing AI Agents for FHM.EMU..." },
      { cls: "log-ok", icon: "✔", msg: "Shipping clean code to USA & Europe clients..." },
      { cls: "log-ok", icon: "✔", msg: "Unit tests: 1,000/1,000 PASSED (0 Bugs)" },
      { cls: "log-party", icon: "🎉", msg: "SUCCESS: Happy Birthday Anh Nguyễn Đức Hiển!" }
    ];

    steps.forEach((s, index) => {
      window.setTimeout(() => {
        const line = document.createElement("div");
        line.className = "log-line";
        line.innerHTML = `<span class="${s.cls}">${s.icon}</span> ${s.msg}`;
        terminalLogs.appendChild(line);

        if (index === steps.length - 1) {
          audioEngine.playCelebrationFanfare();
          launchGrandFireworks();
          btnRunDeploy.innerHTML = "<span>✔ Deployed! Chạy lại chúc mừng</span>";
          isDeploying = false;
        }
      }, index * 420);
    });
  });

  /* ------------------------------------------------------------------------
   * 7. BÁNH SINH NHẬT TƯƠNG TÁC — THỔI NẾN & MỞ ĐẠI TIỆC
   * ------------------------------------------------------------------------ */
  const cakeStage = document.getElementById("cake-stage");
  const btnBlowCandle = document.getElementById("btn-blow-candle");
  const wishUnlocked = document.getElementById("wish-unlocked");
  const cakeInstruction = document.getElementById("cake-instruction");
  const flames = document.querySelectorAll("[data-flame]");
  const smokes = document.querySelectorAll("[data-smoke]");

  let candlesLit = true;

  function toggleCandles() {
    if (candlesLit) {
      candlesLit = false;
      flames.forEach((f) => f.classList.add("is-out"));
      smokes.forEach((s) => {
        s.classList.remove("is-active");
        void s.offsetWidth;
        s.classList.add("is-active");
      });

      wishUnlocked.hidden = false;
      cakeInstruction.textContent = "Tuyệt vời! Nến đã tắt, pháo hoa đã nở rộ mừng tuổi mới Anh Hiển!";
      btnBlowCandle.innerHTML = "<span>🕯️ Thắp lại nến để ước thêm điều nữa</span>";

      audioEngine.playCelebrationFanfare();
      if (!audioEngine.isPlaying) {
        audioEngine.startMelody();
        syncMusicButtonUI(true);
      }
      launchGrandFireworks();
    } else {
      candlesLit = true;
      flames.forEach((f) => f.classList.remove("is-out"));
      wishUnlocked.hidden = true;
      cakeInstruction.textContent = "Chạm vào ngọn nến hoặc bấm nút bên dưới để thổi nến & kích hoạt pháo hoa đại tiệc!";
      btnBlowCandle.innerHTML = "<span>💨 Thổi Nến & Mở Đại Tiệc</span>";
      audioEngine.playPopSound();
    }
  }

  cakeStage.addEventListener("click", toggleCandles);
  cakeStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCandles();
    }
  });
  btnBlowCandle.addEventListener("click", toggleCandles);
})();
