document.addEventListener('DOMContentLoaded', () => {
  const FALLBACK_RELEASE = {
    version: '1.0.10',
    tag: 'v1.0.10',
    publishedAt: 'Dec 17, 2026',
    downloadUrl: 'https://github.com/BreadBoard-Dev/vortex-releases/releases/download/v1.0.10/VortexDownloader_v1.0.10_Setup.exe',
    fileName: 'VortexDownloader_v1.0.10_Setup.exe',
    fileSizeMb: '160.5 MB',
    releaseUrl: 'https://github.com/BreadBoard-Dev/vortex-releases/releases/latest'
  };

  async function syncLatestRelease() {
    let rel = FALLBACK_RELEASE;
    try {
      const resp = await fetch('https://api.github.com/repos/BreadBoard-Dev/vortex-releases/releases/latest', {
        headers: { Accept: 'application/vnd.github.v3+json' }
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.tag_name) {
          const rawTag = data.tag_name;
          const version = rawTag.startsWith('v') ? rawTag.slice(1) : rawTag;
          const exe = Array.isArray(data.assets)
            ? data.assets.find((a) => a.name.toLowerCase().endsWith('.exe'))
            : null;
          const publishedAt = data.published_at
            ? new Date(data.published_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              })
            : FALLBACK_RELEASE.publishedAt;

          rel = {
            version,
            tag: rawTag.startsWith('v') ? rawTag : `v${rawTag}`,
            publishedAt,
            downloadUrl: exe ? exe.browser_download_url : FALLBACK_RELEASE.downloadUrl,
            fileName: exe ? exe.name : FALLBACK_RELEASE.fileName,
            fileSizeMb: exe ? `${(exe.size / (1024 * 1024)).toFixed(1)} MB` : FALLBACK_RELEASE.fileSizeMb,
            releaseUrl: data.html_url || FALLBACK_RELEASE.releaseUrl
          };
        }
      }
    } catch (_) {
      // Keep verified v1.0.10 fallback values silently when offline or rate-limited
    }

    document.querySelectorAll('[data-release-version]').forEach((el) => {
      el.textContent = rel.tag;
    });
    document.querySelectorAll('[data-release-download]').forEach((el) => {
      el.setAttribute('href', rel.downloadUrl);
    });
    document.querySelectorAll('[data-release-filename]').forEach((el) => {
      el.textContent = rel.fileName;
    });
    document.querySelectorAll('[data-release-size]').forEach((el) => {
      el.textContent = `Windows 10 / 11 (64-bit) · Inno Setup · ${rel.fileSizeMb}`;
    });
    document.querySelectorAll('[data-release-size-short]').forEach((el) => {
      el.textContent = `${rel.fileSizeMb} Setup (.exe)`;
    });
    document.querySelectorAll('[data-release-date]').forEach((el) => {
      el.textContent = rel.publishedAt;
    });
    document.querySelectorAll('[data-release-url]').forEach((el) => {
      el.setAttribute('href', rel.releaseUrl);
    });
    document.querySelectorAll('.release-checksum-row').forEach((el) => {
      el.hidden = rel.version !== FALLBACK_RELEASE.version;
    });
  }

  syncLatestRelease();

  // Mobile Menu
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hero Frame View Switcher (Queue vs Telemetry)
  const heroImg = document.getElementById('heroPreviewImg');
  const heroLabel = document.getElementById('heroFrameLabel');
  document.querySelectorAll('.frame-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.frame-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      if (heroImg) heroImg.src = tab.dataset.heroImg;
      if (heroLabel) heroLabel.textContent = tab.dataset.heroTitle;
    });
  });

  // Curated v1.0.10 Desktop UI Screenshots (8 accurate screens)
  const galleryItems = [
    {
      src: 'snapshots/01_vortex_main_dashboard.png',
      title: 'Main Download Queue',
      category: 'engine',
      label: 'Queue UI',
      desc: 'Main desktop library showing parallel transfer speeds, category filters, Turbo toggle, and active queue actions.'
    },
    {
      src: 'snapshots/02_vortex_segment_visualizer_telemetry.png',
      title: 'Parallel Socket Telemetry',
      category: 'engine',
      label: 'Telemetry',
      desc: 'Real-time per-socket telemetry displaying up to 32 parallel byte streams and live work-stealing chunks.'
    },
    {
      src: 'snapshots/03_vortex_add_download_dialog.png',
      title: 'New Download Setup',
      category: 'engine',
      label: 'Task Setup',
      desc: 'Configure custom destination paths, socket count (1–32), referer headers, cookies, and checksums.'
    },
    {
      src: 'snapshots/04_vortex_browser_integration_manager.png',
      title: 'Browser Integration Hub',
      category: 'integration',
      label: 'Native Host',
      desc: 'One-click Enterprise Policy and Native Messaging setup for Chrome, Microsoft Edge, Brave, and Firefox.'
    },
    {
      src: 'snapshots/05_vortex_settings_engine_limits.png',
      title: 'Engine & Buffer Settings',
      category: 'integration',
      label: 'Performance',
      desc: 'Configure default VDM category folders, concurrent task limits, speed caps, and TCP/disk buffer settings.'
    },
    {
      src: 'snapshots/06_vortex_settings_browser_tab.png',
      title: 'Browser & Media Sniffer Rules',
      category: 'integration',
      label: 'Extensions',
      desc: 'Manage automated download interception, HTML5 video sniffer overlays, and site exclusion rules.'
    },
    {
      src: 'snapshots/10_vortex_license_modal_lifetime.png',
      title: 'Digital License Activation',
      category: 'licensing',
      label: 'Licensing',
      desc: 'In-app license view supporting 30-Day Free Trial, 1-Month (₹299), 3-Month (₹599), and Lifetime (₹1,299) keys.'
    },
    {
      src: 'snapshots/12_vortex_checksum_integrity_verifier.png',
      title: 'Checksum Verifier',
      category: 'licensing',
      label: 'Verification',
      desc: 'Verify downloaded files offline against official SHA-256, SHA-1, and MD5 checksums.'
    }
  ];

  const galleryGrid = document.getElementById('galleryGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderGallery(filter = 'all') {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';
    const list = filter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

    list.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'gallery-card';
      card.innerHTML = `
        <div class="gallery-thumb">
          <img src="${item.src}" alt="${item.title}" loading="lazy">
        </div>
        <div class="gallery-meta">
          <span class="gallery-cat">${item.label}</span>
          <div class="gallery-title">${item.title}</div>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(galleryItems.indexOf(item)));
      galleryGrid.appendChild(card);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  renderGallery('all');

  // Lightbox
  const lb = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  let activeIdx = 0;

  function renderLightbox() {
    const item = galleryItems[activeIdx];
    if (!item || !lbImg || !lbCap) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCap.innerHTML = `<strong>${item.title}</strong> &mdash; ${item.desc}`;
  }

  function openLightbox(idx) {
    activeIdx = idx;
    renderLightbox();
    if (lb) {
      lb.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (lb) {
      lb.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
  }
  if (lbPrev) {
    lbPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      activeIdx = (activeIdx - 1 + galleryItems.length) % galleryItems.length;
      renderLightbox();
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', (e) => {
      e.stopPropagation();
      activeIdx = (activeIdx + 1) % galleryItems.length;
      renderLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!lb || !lb.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && lbPrev) lbPrev.click();
    if (e.key === 'ArrowRight' && lbNext) lbNext.click();
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        const q = other.querySelector('.faq-q');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
});