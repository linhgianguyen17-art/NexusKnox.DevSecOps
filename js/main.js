/* ============================================================
   NEXUSKNOX — INTERACTION, LANYARD API & BILINGUAL (EN/VI)
   Pure Vanilla JS ES6+ • No external libraries
   ============================================================ */

(() => {
  'use strict';

  // Always start at the top (prevent browser jump to #homelab or cached scroll)
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  if (window.location.hash) {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  window.addEventListener('pageshow', () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  });

  const DISCORD_ID = '1398218604507299912';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  /* ----------------------------------------------------------
     1. I18N (EN / VI — single active language button)
     ---------------------------------------------------------- */
  const I18N = {
    vi: {
      skip: 'Chuyển đến nội dung chính',
      nav_about: 'Giới thiệu',
      nav_skills: 'Kỹ năng',
      nav_homelab: 'Homelab',
      nav_achievements: 'Chứng chỉ',
      nav_connect: 'Liên hệ',
      hero_status: 'Khóa A1-K60 • THPT Tùng Thiện • Online',
      hero_greeting: 'Xin chào, tôi là',
      hero_tagline: 'Trải nghiệm số được kiến tạo bằng sự sáng tạo.',
      hero_cta_skills: 'Khám phá Kỹ năng',
      hero_cta_connect: 'Kết nối với tôi',
      meta_focus_label: 'Trọng tâm',
      meta_focus_val: 'Web · Bảo mật · Mạng',
      meta_id_label: 'Discord ID',
      meta_base_label: 'Khu vực',
      about_tag: '01 // Giới thiệu',
      about_title: 'Hồ sơ & Hành trình công nghệ.',
      copy_id: 'Sao chép ID',
      copied: 'Đã chép',
      skills_tag: '02 // Đam mê & Năng lực',
      skills_title: 'Kỹ năng & Lĩnh vực quan tâm.',
      skills_desc: 'Những công nghệ, công cụ và lĩnh vực cốt lõi mà tôi đang rèn luyện và khám phá mỗi ngày.',
      s1_title: 'Lập trình',
      s1_desc: 'Giải quyết vấn đề, tư duy logic và thuật toán với nền tảng vững chắc.',
      s2_title: 'Phát triển Website',
      s2_desc: 'Thiết kế và xây dựng giao diện web tối giản, phản hồi mượt mà trên mọi thiết bị.',
      s3_title: 'An toàn thông tin',
      s3_desc: 'Rèn luyện tư duy bảo mật, kiến thức an toàn cơ bản và thử thách CTF.',
      s3_tag1: 'Bảo mật cơ bản',
      s4_title: 'Mạng máy tính',
      s4_desc: 'Hiểu rõ các giao thức cốt lõi, định tuyến tên miền và truyền thông web.',
      s5_title: 'Hệ điều hành',
      s5_desc: 'Làm việc thành thạo trên các bản phân phối Linux bảo mật và môi trường Windows.',
      s6_title: 'AI Agent',
      s6_desc: 'Ứng dụng quy trình AI Agent hiện đại để tăng tốc học tập, thử nghiệm và lập trình.',
      interests_title: 'Lĩnh vực quan tâm',
      interests_sub: 'ĐỊNH HƯỚNG // 07',
      int_1: 'Lập trình',
      int_2: 'An toàn thông tin',
      int_4: 'Bảo mật Cloud',
      int_5: 'Kỹ thuật mạng',
      int_6: 'Kiến trúc hệ thống',
      int_7: 'Thử nghiệm công nghệ',
      homelab_tag: '03 // Homelab',
      homelab_title: 'Cấu hình máy cá nhân.',
      homelab_desc: 'Môi trường làm việc, lập trình và thực hành hệ thống hằng ngày của tôi.',
      homelab_role: 'Workstation chính // Lab & Coding',
      spec_cpu: 'Vi xử lý (CPU)',
      spec_gpu: 'Card đồ họa (GPU)',
      spec_ram: 'Bộ nhớ (RAM)',
      spec_os: 'Hệ điều hành (OS)',
      spec_mb: 'Bo mạch chủ (Mainboard)',
      ach_tag: '04 // Chứng chỉ & Thành tích',
      ach_title: 'Chứng chỉ & Cột mốc.',
      cert_all: 'Tất cả',
      cert_upcoming: 'Đang cập nhật',
      cert_slot_web: 'Chứng chỉ Web Development',
      cert_slot_desc: 'HTML · CSS · JavaScript',
      cert_slot_net: 'Chứng chỉ Mạng & Hệ thống',
      cert_slot_sec: 'Chứng chỉ An toàn thông tin',
      cert_slot_ai: 'Cột mốc AI Agent & Automation',
      cert_slot_linux: 'Thực hành Linux & Windows',
      cert_slot_ctf: 'Thành tích CTF & Security Labs',
      cert_more: 'Xem thêm',
      cert_less: 'Thu gọn',
      cert_verify: 'Xác minh chứng chỉ ↗',
      cert_zoom_in: 'Phóng to',
      cert_zoom_out: 'Thu nhỏ',
      connect_tag: '05 // Liên hệ',
      connect_title: 'Kết nối với tôi trên mạng.',
      toast_lang: 'Đã chuyển sang Tiếng Việt',
      toast_id_copied: 'Đã sao chép Discord ID',
      toast_copy_fail: 'Không thể sao chép — hãy chọn thủ công',
    },
    en: {
      skip: 'Skip to main content',
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_homelab: 'Homelab',
      nav_achievements: 'Certificates',
      nav_connect: 'Contact',
      hero_status: 'Class A1-K60 • Tung Thien High School • Online',
      hero_greeting: 'Hello, I am',
      hero_tagline: 'Digital experiences engineered with creativity.',
      hero_cta_skills: 'Explore Skills',
      hero_cta_connect: 'Connect With Me',
      meta_focus_label: 'Focus',
      meta_focus_val: 'Web · Security · Networks',
      meta_id_label: 'Discord ID',
      meta_base_label: 'Location',
      about_tag: '01 // About Me',
      about_title: 'Profile & Tech Journey.',
      copy_id: 'Copy ID',
      copied: 'Copied',
      skills_tag: '02 // Passions & Capabilities',
      skills_title: 'Skills & Areas of Interest.',
      skills_desc: 'The core technologies, tools, and domains I actively practice and explore every day.',
      s1_title: 'Programming',
      s1_desc: 'Problem solving, logic building, and algorithmic thinking with strongly-typed fundamentals.',
      s2_title: 'Website Development',
      s2_desc: 'Crafting responsive, minimalist interfaces built on clean web standards.',
      s3_title: 'Information Security',
      s3_desc: 'Practicing defensive thinking, security fundamentals, and hands-on CTF challenges.',
      s3_tag1: 'Basic Security',
      s4_title: 'Computer Networks',
      s4_desc: 'Understanding core protocols, packet flow, domain resolution, and web communication.',
      s5_title: 'Operating Systems',
      s5_desc: 'Comfortable working across security-focused Linux distributions and Windows environments.',
      s6_title: 'AI Agents',
      s6_desc: 'Leveraging modern agentic workflows to accelerate learning, prototyping, and engineering.',
      interests_title: 'Areas of Interest',
      interests_sub: 'FOCUS DOMAINS // 07',
      int_1: 'Programming',
      int_2: 'Information Security',
      int_4: 'Cloud Security',
      int_5: 'Network Engineering',
      int_6: 'System Architecture',
      int_7: 'Tech Experimentation',
      homelab_tag: '03 // Homelab',
      homelab_title: 'Personal Computer Specs.',
      homelab_desc: 'My daily workstation for coding, experimentation, and system practice.',
      homelab_role: 'Primary Workstation // Lab & Coding',
      spec_cpu: 'Processor (CPU)',
      spec_gpu: 'Graphics (GPU)',
      spec_ram: 'Memory (RAM)',
      spec_os: 'Operating System (OS)',
      spec_mb: 'Motherboard',
      ach_tag: '04 // Certificates & Achievements',
      ach_title: 'Certificates & Milestones.',
      cert_all: 'All',
      cert_upcoming: 'Coming Soon',
      cert_slot_web: 'Web Development Certificate',
      cert_slot_desc: 'HTML · CSS · JavaScript',
      cert_slot_net: 'Network & Systems Certificate',
      cert_slot_sec: 'Information Security Certificate',
      cert_slot_ai: 'AI Agent & Automation Milestone',
      cert_slot_linux: 'Linux & Windows Practice',
      cert_slot_ctf: 'CTF & Security Labs',
      cert_more: 'Show More',
      cert_less: 'Show Less',
      cert_verify: 'Verify Badge ↗',
      cert_zoom_in: 'Zoom In',
      cert_zoom_out: 'Zoom Out',
      connect_tag: '05 // Contact',
      connect_title: 'Find me across the network.',
      toast_lang: 'Language switched to English',
      toast_id_copied: 'Discord ID copied to clipboard',
      toast_copy_fail: 'Copy failed — please select manually',
    },
  };

  const LANG_KEY = 'nxk-lang';
  const langToggle = document.getElementById('langToggle');
  const langCurrent = document.getElementById('langCurrent');
  let currentLang = 'vi';

  const applyLang = (lang, notify = false) => {
    currentLang = lang === 'en' ? 'en' : 'vi';
    root.setAttribute('lang', currentLang);
    const dict = I18N[currentLang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    if (langCurrent) langCurrent.textContent = currentLang.toUpperCase();
    updateCertView();
    if (lastPresence) renderPresence(lastPresence);

    try { localStorage.setItem(LANG_KEY, currentLang); } catch (_) {}
    if (notify) showToast(dict.toast_lang);
  };

  const getInitialLang = () => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'vi') return saved;
    } catch (_) {}
    return 'vi';
  };

  /* ----------------------------------------------------------
     2. THEME TOGGLE (localStorage)
     ---------------------------------------------------------- */
  const THEME_KEY = 'nxk-theme';
  const themeToggle = document.getElementById('themeToggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#F7F7F8' : '#090909');
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  };

  const getInitialTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    return 'dark';
  };

  applyTheme(getInitialTheme());

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(currentLang === 'vi'
      ? `Đã chuyển sang chế độ ${next === 'dark' ? 'TỐI' : 'SÁNG'}`
      : `Theme switched to ${next.toUpperCase()} mode`);
  });

  langToggle?.addEventListener('click', () => {
    applyLang(currentLang === 'vi' ? 'en' : 'vi', true);
  });

  /* ----------------------------------------------------------
     3. LANYARD API — REAL-TIME DISCORD SYNC (WebSocket + REST)
     ---------------------------------------------------------- */
  const lanyardAvatar = document.getElementById('lanyardAvatar');
  const lanyardStatusDot = document.getElementById('lanyardStatusDot');
  const lanyardName = document.getElementById('lanyardName');
  const lanyardUsername = document.getElementById('lanyardUsername');
  const lanyardBadge = document.getElementById('lanyardBadge');
  const lanyardPlatforms = document.getElementById('lanyardPlatforms');
  const lanyardCustom = document.getElementById('lanyardCustom');
  const lanyardActivityBox = document.getElementById('lanyardActivityBox');
  const lanyardActivityImg = document.getElementById('lanyardActivityImg');
  const lanyardActivityKind = document.getElementById('lanyardActivityKind');
  const lanyardActivityTitle = document.getElementById('lanyardActivityTitle');
  const lanyardActivitySub = document.getElementById('lanyardActivitySub');
  const lanyardProgress = document.getElementById('lanyardProgress');
  const lanyardProgressBar = document.getElementById('lanyardProgressBar');
  const lanyardTimer = document.getElementById('lanyardTimer');
  const lanyardSyncDot = document.getElementById('lanyardSyncDot');
  const lanyardSyncText = document.getElementById('lanyardSyncText');

  const STATUS_LABELS = {
    vi: { online: 'TRỰC TUYẾN', idle: 'VẮNG MẶT', dnd: 'BẬN (DND)', offline: 'NGOẠI TUYẾN' },
    en: { online: 'ONLINE', idle: 'IDLE', dnd: 'DO NOT DISTURB', offline: 'OFFLINE' },
  };

  let lastPresence = null;
  let activityTimerInterval = null;

  const formatDuration = (ms) => {
    const total = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  };

  const resolveActivityImage = (activity) => {
    const raw = activity?.assets?.large_image;
    if (!raw) return null;
    if (raw.startsWith('mp:external/')) {
      return `https://media.discordapp.net/external/${raw.slice(12)}`;
    }
    if (raw.startsWith('spotify:')) {
      return `https://i.scdn.co/image/${raw.slice(8)}`;
    }
    if (activity.application_id) {
      return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${raw}.png`;
    }
    return null;
  };

  const renderPresence = (d) => {
    if (!d) return;
    lastPresence = d;
    const user = d.discord_user;

    if (user) {
      if (lanyardName) lanyardName.textContent = user.global_name || user.username || 'NexusKnox';
      if (lanyardUsername) lanyardUsername.textContent = `@${user.username || DISCORD_ID}`;
      if (user.avatar && lanyardAvatar) {
        const ext = user.avatar.startsWith('a_') ? 'gif' : 'png';
        lanyardAvatar.src = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=128`;
      }
    }

    const status = d.discord_status || 'offline';
    if (lanyardStatusDot) lanyardStatusDot.className = `lanyard-status-dot ${status}`;
    if (lanyardBadge) {
      lanyardBadge.className = `lanyard-badge ${status}`;
      lanyardBadge.textContent = STATUS_LABELS[currentLang][status] || status.toUpperCase();
    }

    if (lanyardPlatforms) {
      const active = [];
      if (d.active_on_discord_desktop) active.push('PC');
      if (d.active_on_discord_web) active.push('WEB');
      if (d.active_on_discord_mobile) active.push('MOBILE');
      lanyardPlatforms.textContent = active.length ? `· ${active.join(' / ')}` : '';
    }

    const custom = d.activities?.find((a) => a.type === 4);
    if (lanyardCustom) {
      const emoji = custom?.emoji?.name ? `${custom.emoji.name} ` : '';
      lanyardCustom.textContent = custom?.state ? `${emoji}${custom.state}` : '';
    }

    clearInterval(activityTimerInterval);
    const other = d.activities?.find((a) => a.type !== 4 && a.type !== 2);

    if (d.listening_to_spotify && d.spotify) {
      const sp = d.spotify;
      lanyardActivityBox?.classList.remove('is-hidden');
      if (lanyardActivityKind) lanyardActivityKind.textContent = currentLang === 'vi' ? 'ĐANG NGHE SPOTIFY' : 'LISTENING TO SPOTIFY';
      if (lanyardActivityTitle) lanyardActivityTitle.textContent = sp.song || '';
      if (lanyardActivitySub) lanyardActivitySub.textContent = `${sp.artist || ''}${sp.album ? ` · ${sp.album}` : ''}`;
      if (sp.album_art_url && lanyardActivityImg) {
        lanyardActivityImg.src = sp.album_art_url;
        lanyardActivityImg.classList.remove('is-hidden');
      } else {
        lanyardActivityImg?.classList.add('is-hidden');
      }
      if (sp.timestamps?.start && sp.timestamps?.end) {
        lanyardProgress?.classList.remove('is-hidden');
        const tick = () => {
          const now = Date.now();
          const dur = sp.timestamps.end - sp.timestamps.start;
          const elapsed = Math.min(Math.max(0, now - sp.timestamps.start), dur);
          const pct = dur > 0 ? (elapsed / dur) * 100 : 0;
          if (lanyardProgressBar) lanyardProgressBar.style.width = `${pct.toFixed(1)}%`;
          if (lanyardTimer) lanyardTimer.textContent = `${formatDuration(elapsed)} / ${formatDuration(dur)}`;
        };
        tick();
        activityTimerInterval = setInterval(tick, 1000);
      } else {
        lanyardProgress?.classList.add('is-hidden');
        if (lanyardTimer) lanyardTimer.textContent = '';
      }
    } else if (other) {
      lanyardActivityBox?.classList.remove('is-hidden');
      if (lanyardActivityKind) lanyardActivityKind.textContent = currentLang === 'vi' ? 'HOẠT ĐỘNG' : 'ACTIVITY';
      if (lanyardActivityTitle) lanyardActivityTitle.textContent = other.name || '';
      if (lanyardActivitySub) lanyardActivitySub.textContent = [other.details, other.state].filter(Boolean).join(' · ');
      const imgUrl = resolveActivityImage(other);
      if (imgUrl && lanyardActivityImg) {
        lanyardActivityImg.src = imgUrl;
        lanyardActivityImg.classList.remove('is-hidden');
      } else {
        lanyardActivityImg?.classList.add('is-hidden');
      }
      lanyardProgress?.classList.add('is-hidden');
      if (other.timestamps?.start) {
        const tick = () => {
          if (lanyardTimer) lanyardTimer.textContent = formatDuration(Date.now() - other.timestamps.start);
        };
        tick();
        activityTimerInterval = setInterval(tick, 1000);
      } else if (lanyardTimer) {
        lanyardTimer.textContent = '';
      }
    } else {
      lanyardActivityBox?.classList.add('is-hidden');
    }

    if (lanyardSyncDot) lanyardSyncDot.classList.add('live');
    if (lanyardSyncText) {
      lanyardSyncText.textContent = currentLang === 'vi'
        ? 'Đã đồng bộ trực tiếp với Discord · Lanyard WebSocket'
        : 'Live synced with Discord · Lanyard WebSocket';
    }
  };

  // Immediate REST fetch
  const fetchLanyardREST = async () => {
    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`);
      const json = await res.json();
      if (res.ok && json?.success && json.data) {
        renderPresence(json.data);
      } else if (lanyardSyncText) {
        lanyardSyncText.textContent = currentLang === 'vi'
          ? 'Chưa bật Lanyard (hãy vào discord.gg/lanyard để đồng bộ live)'
          : 'Lanyard not monitored yet (join discord.gg/lanyard to sync live)';
      }
    } catch (_) {
      if (lanyardSyncText) {
        lanyardSyncText.textContent = currentLang === 'vi'
          ? 'Không thể kết nối Lanyard API · Hiển thị thông tin mặc định'
          : 'Cannot reach Lanyard API · Showing fallback profile';
      }
    }
  };

  // Real-time WebSocket connection with heartbeat & reconnect
  let wsHeartbeat = null;
  const connectLanyardWS = () => {
    if (!('WebSocket' in window)) return;
    let ws;
    try {
      ws = new WebSocket('wss://api.lanyard.rest/socket');
    } catch (_) {
      return;
    }
    ws.addEventListener('message', (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.op === 1 && msg.d?.heartbeat_interval) {
          ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_ID } }));
          clearInterval(wsHeartbeat);
          wsHeartbeat = setInterval(() => {
            if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ op: 3 }));
          }, msg.d.heartbeat_interval);
        } else if (msg.op === 0 && (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE')) {
          if (msg.d && msg.d.discord_user) renderPresence(msg.d);
        }
      } catch (_) {}
    });
    ws.addEventListener('close', () => {
      clearInterval(wsHeartbeat);
      setTimeout(connectLanyardWS, 5000);
    });
  };

  fetchLanyardREST();
  connectLanyardWS();

  /* ----------------------------------------------------------
     4. CERTIFICATES: HORIZONTAL FILTER + ARROWS + LIMIT 6
     ---------------------------------------------------------- */
  const certTabs = Array.from(document.querySelectorAll('.cert-tab'));
  const certTabsTrack = document.getElementById('certTabs');
  const certPrev = document.getElementById('certPrev');
  const certNext = document.getElementById('certNext');
  const certCards = Array.from(document.querySelectorAll('.cert-card'));
  const certMoreWrap = document.getElementById('certMoreWrap');
  const certMoreBtn = document.getElementById('certMoreBtn');

  const INITIAL_LIMIT = 6;
  let activeCat = 'all';
  let showAllCerts = false;

  function updateCertView() {
    const matching = certCards.filter((card) => activeCat === 'all' || card.dataset.certCat === activeCat);
    certCards.forEach((card) => card.classList.add('is-hidden'));

    const visibleList = showAllCerts ? matching : matching.slice(0, INITIAL_LIMIT);
    visibleList.forEach((card) => card.classList.remove('is-hidden'));

    if (certMoreWrap && certMoreBtn) {
      const hasMore = matching.length > INITIAL_LIMIT;
      certMoreWrap.classList.toggle('is-hidden', !hasMore);
      certMoreBtn.textContent = showAllCerts ? I18N[currentLang].cert_less : I18N[currentLang].cert_more;
    }
  }

  const selectCategory = (cat) => {
    activeCat = cat;
    showAllCerts = false;
    certTabs.forEach((btn) => {
      const isActive = btn.dataset.certFilter === cat;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      if (isActive) btn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    });
    updateCertView();
  };

  certTabs.forEach((btn) => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.certFilter));
  });

  certPrev?.addEventListener('click', () => {
    const idx = certTabs.findIndex((b) => b.dataset.certFilter === activeCat);
    const prevIdx = (idx - 1 + certTabs.length) % certTabs.length;
    selectCategory(certTabs[prevIdx].dataset.certFilter);
    certTabsTrack?.scrollBy({ left: -140, behavior: 'smooth' });
  });

  certNext?.addEventListener('click', () => {
    const idx = certTabs.findIndex((b) => b.dataset.certFilter === activeCat);
    const nextIdx = (idx + 1) % certTabs.length;
    selectCategory(certTabs[nextIdx].dataset.certFilter);
    certTabsTrack?.scrollBy({ left: 140, behavior: 'smooth' });
  });

  certMoreBtn?.addEventListener('click', () => {
    showAllCerts = !showAllCerts;
    updateCertView();
  });

  applyLang(getInitialLang(), false);

  /* ----------------------------------------------------------
     5. NAVBAR SCROLL, PROGRESS & ACTIVE LINK
     ---------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress) scrollProgress.style.width = `${h > 0 ? Math.min((y / h) * 100, 100) : 0}%`;
    navbar?.classList.toggle('is-scrolled', y > 24);

    let currentId = '';
    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= 160 && r.bottom > 160) {
        currentId = `#${sec.id}`;
        break;
      }
    }
    navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === currentId));
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ----------------------------------------------------------
     6. MOBILE MENU
     ---------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const setMenuOpen = (open) => {
    navToggle?.classList.toggle('is-open', open);
    navToggle?.setAttribute('aria-expanded', String(open));
    mobileMenu?.classList.toggle('is-open', open);
    mobileMenu?.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  navToggle?.addEventListener('click', () => setMenuOpen(!mobileMenu?.classList.contains('is-open')));
  mobileMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenuOpen(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 768) setMenuOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenuOpen(false); });

  /* ----------------------------------------------------------
     7. INTERSECTION OBSERVER REVEALS
     ---------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ----------------------------------------------------------
     8. CURSOR GLOW & 3D TILT CARD
     ---------------------------------------------------------- */
  const isPointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cursorGlow = document.getElementById('cursorGlow');
  if (isPointerFine && !prefersReducedMotion.matches) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursorGlow?.classList.add('is-active');
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursorGlow?.classList.remove('is-active'));
    const loop = () => {
      cx += (mx - cx) * 0.08;
      cy += (my - cy) * 0.08;
      if (cursorGlow) {
        cursorGlow.style.left = `${cx}px`;
        cursorGlow.style.top = `${cy}px`;
      }
      window.requestAnimationFrame(loop);
    };
    window.requestAnimationFrame(loop);
  }

  const tiltCard = document.getElementById('tiltCard');
  if (tiltCard && isPointerFine && !prefersReducedMotion.matches) {
    tiltCard.addEventListener('mousemove', (e) => {
      const r = tiltCard.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      tiltCard.style.transform = `rotateX(${((0.5 - py) * 12).toFixed(2)}deg) rotateY(${((px - 0.5) * 14).toFixed(2)}deg)`;
      tiltCard.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      tiltCard.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    });
    tiltCard.addEventListener('mouseleave', () => { tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg)'; });
  }

  /* ----------------------------------------------------------
     9. COPY DISCORD ID & TOAST
     ---------------------------------------------------------- */
  const copyIdBtn = document.getElementById('copyIdBtn');
  copyIdBtn?.addEventListener('click', async () => {
    const dict = I18N[currentLang];
    try {
      await navigator.clipboard.writeText(DISCORD_ID);
      copyIdBtn.textContent = dict.copied;
      showToast(dict.toast_id_copied);
      setTimeout(() => { copyIdBtn.textContent = I18N[currentLang].copy_id; }, 2000);
    } catch (_) {
      showToast(dict.toast_copy_fail);
    }
  });

  /* ----------------------------------------------------------
     10. CERTIFICATE LIGHTBOX — ZALO-WEB CURSOR-ANCHORED ZOOM
     ---------------------------------------------------------- */
  const certModal = document.getElementById('certModal');
  const certModalStage = document.getElementById('certModalStage');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalSub = document.getElementById('certModalSub');
  const certModalVerify = document.getElementById('certModalVerify');
  const certZoomGroup = document.getElementById('certZoomGroup');
  const certZoomIn = document.getElementById('certZoomIn');
  const certZoomOut = document.getElementById('certZoomOut');
  const certZoomReset = document.getElementById('certZoomReset');
  const certModalImg = document.getElementById('certModalImg');
  const certModalPdf = document.getElementById('certModalPdf');

  const MIN_ZOOM = 1;
  const MAX_ZOOM = 4;
  let zScale = 1;
  let zTx = 0;
  let zTy = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartTx = 0;
  let dragStartTy = 0;

  const clampPan = () => {
    if (!certModalStage || !certModalImg || zScale <= 1) {
      zTx = 0;
      zTy = 0;
      return;
    }
    const sw = certModalStage.clientWidth;
    const sh = certModalStage.clientHeight;
    const bw = certModalImg.offsetWidth * zScale;
    const bh = certModalImg.offsetHeight * zScale;
    const maxTx = Math.max(0, (bw - sw) / 2 + 40);
    const maxTy = Math.max(0, (bh - sh) / 2 + 40);
    zTx = Math.max(-maxTx, Math.min(maxTx, zTx));
    zTy = Math.max(-maxTy, Math.min(maxTy, zTy));
  };

  const applyZoomTransform = () => {
    if (!certModalImg) return;
    clampPan();
    certModalImg.style.transform = `translate3d(${zTx.toFixed(2)}px, ${zTy.toFixed(2)}px, 0) scale(${zScale.toFixed(3)})`;
    certModalImg.classList.toggle('can-pan', zScale > 1.01);
    if (certZoomReset) certZoomReset.textContent = `${Math.round(zScale * 100)}%`;
  };

  const zoomAtPoint = (nextScale, clientX, clientY) => {
    if (!certModalStage) return;
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextScale));
    if (clamped === zScale) return;

    const rect = certModalStage.getBoundingClientRect();
    const cx = clientX - (rect.left + rect.width / 2);
    const cy = clientY - (rect.top + rect.height / 2);

    const ratio = clamped / zScale;
    // Keep the exact pixel under the cursor stationary
    zTx = cx - (cx - zTx) * ratio;
    zTy = cy - (cy - zTy) * ratio;
    zScale = clamped;
    applyZoomTransform();
  };

  const resetZoom = () => {
    zScale = 1;
    zTx = 0;
    zTy = 0;
    applyZoomTransform();
  };

  const openCertModal = (card) => {
    const src = card.dataset.certSrc;
    const type = card.dataset.certType || 'image';
    if (!src || !certModal) return;

    if (certModalTitle) certModalTitle.textContent = card.dataset.certTitle || 'Certificate';
    if (certModalSub) certModalSub.textContent = card.dataset.certIssuer || '';

    const verifyUrl = card.dataset.certVerify;
    if (certModalVerify) {
      if (verifyUrl) {
        certModalVerify.href = verifyUrl;
        certModalVerify.classList.remove('is-hidden');
      } else {
        certModalVerify.classList.add('is-hidden');
      }
    }

    resetZoom();
    if (type === 'pdf') {
      certModalImg?.classList.add('is-hidden');
      certZoomGroup?.classList.add('is-hidden');
      if (certModalPdf) {
        certModalPdf.src = `${src}#view=FitH`;
        certModalPdf.classList.remove('is-hidden');
      }
    } else {
      certModalPdf?.classList.add('is-hidden');
      if (certModalPdf) certModalPdf.src = '';
      certZoomGroup?.classList.remove('is-hidden');
      if (certModalImg) {
        certModalImg.src = src;
        certModalImg.alt = card.dataset.certTitle || 'Certificate';
        certModalImg.classList.remove('is-hidden');
      }
    }

    certModal.classList.add('is-open');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCertModal = () => {
    if (!certModal || !certModal.classList.contains('is-open')) return;
    certModal.classList.remove('is-open');
    certModal.setAttribute('aria-hidden', 'true');
    if (certModalPdf) certModalPdf.src = '';
    resetZoom();
    document.body.style.overflow = '';
  };

  // Mouse wheel zoom centered at cursor (Zalo Web style)
  certModalStage?.addEventListener('wheel', (e) => {
    if (certModalImg?.classList.contains('is-hidden')) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    zoomAtPoint(zScale * factor, e.clientX, e.clientY);
  }, { passive: false });

  // Double-click quick toggle zoom at cursor
  certModalImg?.addEventListener('dblclick', (e) => {
    e.preventDefault();
    if (zScale > 1.05) {
      resetZoom();
    } else {
      zoomAtPoint(2.2, e.clientX, e.clientY);
    }
  });

  // Drag to pan while zoomed in
  certModalImg?.addEventListener('pointerdown', (e) => {
    if (zScale <= 1.01) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartTx = zTx;
    dragStartTy = zTy;
    certModalImg.classList.add('is-dragging');
    certModalImg.setPointerCapture(e.pointerId);
  });

  certModalImg?.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    zTx = dragStartTx + (e.clientX - dragStartX);
    zTy = dragStartTy + (e.clientY - dragStartY);
    applyZoomTransform();
  });

  const endDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    certModalImg?.classList.remove('is-dragging');
    if (e?.pointerId != null && certModalImg?.hasPointerCapture(e.pointerId)) {
      certModalImg.releasePointerCapture(e.pointerId);
    }
  };
  certModalImg?.addEventListener('pointerup', endDrag);
  certModalImg?.addEventListener('pointercancel', endDrag);

  // Toolbar zoom buttons (center of stage)
  const zoomCenter = (factor) => {
    if (!certModalStage) return;
    const r = certModalStage.getBoundingClientRect();
    zoomAtPoint(zScale * factor, r.left + r.width / 2, r.top + r.height / 2);
  };
  certZoomIn?.addEventListener('click', () => zoomCenter(1.25));
  certZoomOut?.addEventListener('click', () => zoomCenter(1 / 1.25));
  certZoomReset?.addEventListener('click', resetZoom);

  document.querySelectorAll('.cert-card[data-cert-src]').forEach((card) => {
    card.addEventListener('click', () => openCertModal(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCertModal(card);
      }
    });
  });

  certModal?.querySelectorAll('[data-close-cert-modal]').forEach((el) => {
    el.addEventListener('click', closeCertModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCertModal();
  });

  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2500);
  }
})();
