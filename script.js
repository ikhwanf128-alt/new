const NARAKALA_DATA = {
    brand: {
        name: 'NARAKALA',
        tagline: 'Stories Beyond Time'
    },
    contacts: {
        waPrimary: '6285742231496',
        waSecondary: '6281903560950',
        instagram: 'https://www.instagram.com/narakala_photography/'
    },
    scheduleConfig: {
        defaultYear: 2027,
        defaultMonth: 0, // Januari 2027
        sessionDurationMinutes: 180,
        slots24h: [
            { key: '08:00', range: '08:00 - 11:00 WIB' },
            { key: '13:00', range: '13:00 - 16:00 WIB' },
            { key: '18:30', range: '18:30 - 21:00 WIB' }
        ]
    },
    services: [
        { num: '01', name: 'Wedding', desc: 'Your love story, cinematic — dokumentasi hari pernikahan.' },
        { num: '02', name: 'Prewedding', desc: 'Beyond the poses, into the real you.' },
        { num: '03', name: 'Engagement Prewedding', desc: 'A new chapter, beautifully captured.' },
        { num: '04', name: 'Video Wedding, Engagement & Prewedding', desc: 'A single moment, a million stories.' }
    ],
    packages: [
        // WEDDING
        {
            id: 'wedding-basic',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Basic',
            price: 'IDR 650.000',
            features: [
                '1 Fotografer',
                'Unlimited Shoot',
                'One shirts',
                '80 edited high-resolution photos',
                'Upload G-Drive'
            ]
        },
        {
            id: 'wedding-minimalist',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Minimalist',
            price: 'IDR 850.000',
            features: [
                '1 Fotografer',
                'Unlimited Shoot',
                '2 shirts / 3 shirts',
                '150 edited high-resolution photos',
                'Album simple 2 roll',
                'Upload G-Drive',
                '1 print photo size 10 R'
            ]
        },
        {
            id: 'wedding-simple',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Simple',
            price: 'IDR 1.300.000',
            features: [
                '1 Fotografer',
                'Unlimited Shoot',
                'Two shirts',
                'All edited high-resolution photos',
                'Album simple magnetik 80',
                'Flashdisk',
                'Upload G-Drive',
                '1 print photo size 10 R'
            ]
        },
        {
            id: 'wedding-silver',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Silver',
            price: 'IDR 2.300.000',
            features: [
                '2 Fotografer',
                'Unlimited Shoot',
                '2 shirts / 3 shirts',
                'All edited high-resolution photos',
                'Album premium magnetik 80',
                'Flashdisk',
                'Upload G-Drive',
                '2 print photo size 16 R',
                'WCC session'
            ]
        },
        {
            id: 'wedding-simple-pv',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Simple Package Photo & Video',
            price: 'IDR 2.500.000',
            features: [
                '1 Fotografer',
                '1 Videografer',
                '8 jam kerja',
                'Unlimited Shoot',
                'All edited high-resolution photos',
                'Album magnetik 120',
                'Flashdisk',
                'Print photo size 10 R',
                'Upload G-Drive',
                'Cinematik 1 mnt - 2 mnt'
            ]
        },
        {
            id: 'wedding-silver-pv',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Silver Package Photo & Video',
            price: 'IDR 4.500.000',
            features: [
                '2 Fotografer',
                '1 Videografer',
                'Unlimited Shoot',
                '8 jam kerja',
                'All edited high-resolution photos',
                'Album premium magnetik 120',
                'Flashdisk',
                'Upload G-Drive',
                'Cinematik 1 mnt - 2 mnt',
                'Print photo size 10 R',
                'WCC session'
            ]
        },
        {
            id: 'wedding-gold-photobooth',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Gold Package | Free Photobooth',
            price: 'IDR 5.600.000',
            features: [
                '1 Fotografer Utama (Liputan Formal / Acara)',
                '1 Fotografer Candid (Momen detail & reaksi tamu)',
                '1 Videografer (Dokumentasi Cinematic / Liputan)',
                '1 Asisten / Lighting Crew',
                'Unlimited Shoot',
                '8 jam kerja',
                'Album Magnetic / Kolase 20x30 cm',
                'Flashdisk',
                'Upload G-Drive',
                'Video Cinematic Teaser / Highlight',
                '3 print photo size 16 RP (60 x 54 cm)',
                'WCC session',
                'Free Photobooth (2 hours service, unlimited photo & cetak, property)'
            ]
        },
        {
            id: 'wedding-gold-prewed',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Gold Package | Free Prewedding',
            price: 'IDR 7.500.000',
            features: [
                '1 Fotografer Utama (Liputan Formal / Acara)',
                '1 Fotografer Candid (Momen detail & reaksi tamu)',
                '2 Videografer (Dokumentasi Cinematic / Liputan)',
                '1 Asisten / Lighting Crew',
                'Unlimited Shoot',
                '8 jam kerja',
                'Album Magnetic / Kolase 20x30 cm',
                'Flashdisk',
                'Upload G-Drive',
                'Video Cinematic Teaser / Highlight',
                '3 print photo size 16 RP (60 x 54 cm)',
                'WCC session',
                'Free Photobooth (3 hours service)',
                'Free Prewedding (5 hours photoshoot, 1 fotografer, 100 photo edited)'
            ]
        },

        // ENGAGEMENT & PREWEDDING
        {
            id: 'eng-basic',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Basic',
            price: 'IDR 650.000',
            features: ['1 Fotografer', '6 jam kerja', 'Unlimited Shoot', 'All edited high-resolution photos', 'Upload G-Drive']
        },
        {
            id: 'eng-minimalist',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Minimalist',
            price: 'IDR 800.000',
            features: ['1 Fotografer', '8 jam kerja', 'Unlimited Shoot', 'All edited high-resolution photos', 'Upload G-Drive']
        },
        {
            id: 'eng-simple',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Simple',
            price: 'IDR 1.000.000',
            features: ['1 Fotografer', '8 jam kerja', 'Unlimited Shoot', 'All edited high-resolution photos', 'Album Magnetik', 'Flashdisk', 'Upload G-Drive']
        },
        {
            id: 'eng-silver',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Silver',
            price: 'IDR 1.300.000',
            features: ['1 Fotografer', '8 jam kerja', 'Unlimited Shoot', 'All edited high-resolution photos', 'Album magnetik', 'Flashdisk', 'Upload G-Drive', 'WCC session']
        },
        {
            id: 'eng-simple-mua',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Simple Package x MUA',
            price: 'IDR 2.300.000',
            features: ['1 Fotografer', '1 Videografer', 'Make up artist', '8 jam kerja', 'Unlimited Shoot', 'Album simple', 'Flashdisk', 'Upload G-Drive', 'Cinematik 1 mnt', 'WCC session']
        },
        {
            id: 'eng-silver-mua-deco',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Silver Package x MUA x Decoration',
            price: 'IDR 3.800.000',
            features: ['1 Fotografer', '1 Videografer', '8 jam kerja', 'Unlimited Shoot', 'Album magnetik', 'Flashdisk', 'Upload G-Drive', 'Cinematik 1 mnt - 2 mnt', 'Decoration', 'WCC session']
        },
        {
            id: 'eng-gold-mua',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Gold Engagement & Prewedding - MUA',
            price: 'IDR 5.200.000',
            features: ['1 Fotografer', '1 Fotografer candid', '1 Videografer', 'Unlimited Shoot', '8 jam kerja', 'Album magnetik', 'Flashdisk', 'Upload G-Drive', 'Cinematik 1 mnt - 2 mnt', 'Decoration', 'WCC session', 'MUA']
        },

        // VIDEO WEDDING, ENGAGEMENT & PREWEDDING
        {
            id: 'video-cinematic-1',
            category: 'video',
            categoryLabel: 'Video Wedding, Engagement & Prewedding',
            name: 'Package Cinematic 1',
            price: 'IDR 1.000.000',
            features: ['Video Teaser 1 Menit Instagram', 'Soft File Google Drive', '8 jam kerja', '1 Videographer', 'Revisi 1x']
        },
        {
            id: 'video-cinematic-2',
            category: 'video',
            categoryLabel: 'Video Wedding, Engagement & Prewedding',
            name: 'Package Cinematic 2',
            price: 'IDR 2.000.000',
            features: ['Video Teaser 1 Menit Instagram', 'Video Full Cinematic 3-5 menit', '8 Jam Kerja', '1 Videographer', 'Soft File Google Drive', 'Flashdisk dan Box Flashdisk', 'Revisi']
        }
    ]
};

function buildWaUrl(number, message) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

document.addEventListener('DOMContentLoaded', () => {
    const { waPrimary, waSecondary, instagram } = NARAKALA_DATA.contacts;

    // 1. Header & Navigasi Mobile
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    window.addEventListener('scroll', () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 40);
    });

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.textContent = isOpen ? '✕' : '☰';
        });

        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.textContent = '☰';
            });
        });
    }

    // 2. Link Kontak Utama
    const defaultMsg = 'Halo NARAKALA, saya ingin konsultasi paket dokumentasi 2027.';
    const waLink1 = document.getElementById('wa-link-1');
    const waLink2 = document.getElementById('wa-link-2');
    const igLink = document.getElementById('ig-link');
    if (waLink1) waLink1.href = buildWaUrl(waPrimary, defaultMsg);
    if (waLink2) waLink2.href = buildWaUrl(waSecondary, defaultMsg);
    if (igLink) igLink.href = instagram;

    // 3. Musik Latar & Tombol Kontrol
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    let musicStartedByUser = false;

    function syncMusicButton() {
        if (!musicToggle || !bgMusic) return;
        const isPlaying = !bgMusic.paused;
        musicToggle.textContent = isPlaying ? '♫ Musik: On' : '♫ Musik: Off';
        musicToggle.classList.toggle('muted', !isPlaying);
    }

    function tryPlayMusic() {
        if (!bgMusic) return;
        bgMusic.play().then(() => {
            musicStartedByUser = true;
            if (musicToggle) musicToggle.classList.remove('hidden');
            syncMusicButton();
        }).catch(() => {
            if (musicToggle) {
                musicToggle.classList.remove('hidden');
                syncMusicButton();
            }
        });
    }

    if (musicToggle && bgMusic) {
        musicToggle.addEventListener('click', () => {
            if (bgMusic.paused) {
                tryPlayMusic();
            } else {
                bgMusic.pause();
                syncMusicButton();
            }
        });

        bgMusic.addEventListener('play', syncMusicButton);
        bgMusic.addEventListener('pause', syncMusicButton);

        document.addEventListener('pointerdown', () => {
            if (!musicStartedByUser && bgMusic.paused) {
                tryPlayMusic();
            }
        }, { once: true });
    }

    // 4. Layanan
    const servicesGrid = document.getElementById('services-grid');
    if (servicesGrid) {
        servicesGrid.innerHTML = NARAKALA_DATA.services.map((item) => `
            <article class="service-card">
                <div class="service-num">${item.num}</div>
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
            </article>
        `).join('');
    }

    // 5. Pricelist & Modal Paket
    const pricelistGrid = document.getElementById('pricelist-grid');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const modal = document.getElementById('booking-modal');
    const closeModalBtn = document.getElementById('close-modal');

    function openPackageModal(pkgId) {
        const pkg = NARAKALA_DATA.packages.find((item) => item.id === pkgId);
        if (!pkg || !modal) return;

        document.getElementById('modal-category').textContent = pkg.categoryLabel;
        document.getElementById('modal-title').textContent = pkg.name;
        document.getElementById('modal-price').textContent = pkg.price;
        document.getElementById('modal-features').innerHTML = pkg.features.map((f) => `<li>${f}</li>`).join('');

        const msg = `Halo NARAKALA, saya tertarik berdiskusi tentang paket ${pkg.categoryLabel} - ${pkg.name} (${pkg.price}).`;
        document.getElementById('modal-wa-1').href = buildWaUrl(waPrimary, msg);
        document.getElementById('modal-wa-2').href = buildWaUrl(waSecondary, msg);

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closePackageModal() {
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    function renderPackages(filter = 'wedding') {
        if (!pricelistGrid) return;
        const filtered = filter === 'all'
            ? NARAKALA_DATA.packages
            : NARAKALA_DATA.packages.filter((pkg) => pkg.category === filter);

        pricelistGrid.innerHTML = filtered.map((pkg) => `
            <article class="package-card">
                <div>
                    <div class="package-tag">${pkg.categoryLabel}</div>
                    <h3>${pkg.name}</h3>
                    <div class="package-price">${pkg.price}</div>
                    <ul class="package-features">
                        ${pkg.features.map((f) => `<li>${f}</li>`).join('')}
                    </ul>
                </div>
                <button type="button" class="select-btn" data-id="${pkg.id}">Pilih / Diskusi Paket</button>
            </article>
        `).join('');

        pricelistGrid.querySelectorAll('.select-btn').forEach((btn) => {
            btn.addEventListener('click', () => openPackageModal(btn.dataset.id));
        });
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            tabButtons.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            renderPackages(btn.dataset.category);
        });
    });

    if (closeModalBtn) closeModalBtn.addEventListener('click', closePackageModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closePackageModal();
        });
    }
    renderPackages('wedding');

    // 6. Filter & Lightbox Portofolio
    const fotoFilterBtns = document.querySelectorAll('.foto-filter-btn');
    const fotoCards = document.querySelectorAll('.foto-card');
    const fotoLightbox = document.getElementById('foto-lightbox');
    const fotoLightboxInner = fotoLightbox ? fotoLightbox.querySelector('.foto-lightbox-inner') : null;
    const fotoLightboxCaption = document.getElementById('foto-lightbox-caption');
    const closeFotoLightbox = document.getElementById('close-foto-lightbox');

    let fotoLightboxStage = document.getElementById('foto-lightbox-stage');
    if (fotoLightboxInner && !fotoLightboxStage) {
        fotoLightboxStage = document.createElement('div');
        fotoLightboxStage.id = 'foto-lightbox-stage';
        const existingImg = document.getElementById('foto-lightbox-img');
        if (existingImg) existingImg.replaceWith(fotoLightboxStage);
        else fotoLightboxInner.insertBefore(fotoLightboxStage, fotoLightboxCaption || null);
    }

    function closeFotoModal() {
        if (!fotoLightbox || !fotoLightboxStage) return;
        fotoLightboxStage.innerHTML = '';
        fotoLightbox.classList.remove('open');
        fotoLightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    fotoFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            fotoFilterBtns.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            fotoCards.forEach((card) => {
                const show = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !show);
            });
        });
    });

    fotoCards.forEach((card) => {
        card.addEventListener('click', () => {
            if (!fotoLightbox || !fotoLightboxStage) return;
            const videoEl = card.querySelector('video');
            const imgEl = card.querySelector('img');
            const videoSrc = card.dataset.videoSrc || (videoEl ? (videoEl.currentSrc || videoEl.getAttribute('src')) : '');

            fotoLightboxStage.innerHTML = '';
            if (videoEl && videoSrc) {
                const player = document.createElement('video');
                player.src = videoSrc;
                player.controls = true;
                player.autoplay = true;
                player.playsInline = true;
                fotoLightboxStage.appendChild(player);
                if (bgMusic && !bgMusic.paused) bgMusic.pause();
            } else if (imgEl) {
                const preview = document.createElement('img');
                preview.src = imgEl.src;
                preview.alt = imgEl.alt;
                fotoLightboxStage.appendChild(preview);
            }

            if (fotoLightboxCaption) {
                fotoLightboxCaption.textContent = card.dataset.caption || (imgEl ? imgEl.alt : 'Media NARAKALA');
            }
            fotoLightbox.classList.add('open');
            fotoLightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    if (closeFotoLightbox) closeFotoLightbox.addEventListener('click', closeFotoModal);
    if (fotoLightbox) {
        fotoLightbox.addEventListener('click', (e) => {
            if (e.target === fotoLightbox) closeFotoModal();
        });
    }

    const mediaLightbox = document.getElementById('media-lightbox');
    const closeMediaLightbox = document.getElementById('close-media-lightbox');
    function closeMediaLightboxFn() {
        if (!mediaLightbox) return;
        mediaLightbox.classList.remove('open');
        mediaLightbox.setAttribute('aria-hidden', 'true');
    }
    if (closeMediaLightbox) closeMediaLightbox.addEventListener('click', closeMediaLightboxFn);
    if (mediaLightbox) {
        mediaLightbox.addEventListener('click', (e) => {
            if (e.target === mediaLightbox) closeMediaLightboxFn();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closePackageModal();
            closeFotoModal();
            closeMediaLightboxFn();
        }
    });

    // 7. Kalender Jadwal + Rentang Jam Bebas 24 Jam
    const calGrid = document.getElementById('calendar-grid');
    const calLabel = document.getElementById('cal-month-label');
    const calPrev = document.getElementById('cal-prev');
    const calNext = document.getElementById('cal-next');
    const calInfo = document.getElementById('calendar-selected-info');
    const jamBox = document.getElementById('jam-box');
    const jamTitle = document.getElementById('jam-title');
    const jamList = document.getElementById('jam-list');
    const jamSelectedBar = document.getElementById('jam-selected-bar');
    const jamSelectedText = document.getElementById('jam-selected-text');
    const jamWaBtn = document.getElementById('jam-wa-btn');

    if (calGrid && calLabel && calPrev && calNext) {
        const { defaultYear, defaultMonth, sessionDurationMinutes, slots24h } = NARAKALA_DATA.scheduleConfig;
        const monthNames = [
            'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
            'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];

        let scheduleStatus = {};
        let viewYear = defaultYear;
        let viewMonth = defaultMonth;
        let selectedIso = '';

        function formatIso(y, m, d) {
            return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        }

        function normalizeTime24(value) {
            const match = String(value || '').trim().match(/^(\d{1,2}):(\d{2})$/);
            if (!match) return '';
            const hh = Number(match[1]);
            const mm = Number(match[2]);
            if (hh < 0 || hh > 23 || mm < 0 || mm > 59) return '';
            return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
        }

        function toMinutes(hhmm) {
            const [h, m] = hhmm.split(':').map(Number);
            return h * 60 + m;
        }

        function addMinutes24(hhmm, deltaMinutes) {
            const total = (toMinutes(hhmm) + deltaMinutes + 1440) % 1440;
            const hh = Math.floor(total / 60);
            const mm = total % 60;
            return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
        }

        const clientSchedule = {
            start: '08:00',
            end: addMinutes24('08:00', sessionDurationMinutes),
            endManual: false,
            durationMinutes: sessionDurationMinutes
        };

        function rangesOverlap(startA, endA, startB, endB) {
            const a0 = toMinutes(startA);
            let a1 = toMinutes(endA);
            if (a1 <= a0) a1 += 1440;

            const b0 = toMinutes(startB);
            let b1 = toMinutes(endB);
            if (b1 <= b0) b1 += 1440;

            return a0 < b1 && b0 < a1;
        }

        function getDaySlots(iso) {
            const raw = scheduleStatus[iso];
            if (raw && typeof raw === 'object') {
                return slots24h.map(({ key, range }) => ({
                    key,
                    range,
                    status: raw[key] || 'available'
                }));
            }
            const dayStatus = raw || 'available';
            return slots24h.map(({ key, range }) => ({
                key,
                range,
                status: dayStatus
            }));
        }

        function getDayOverallStatus(iso) {
            const raw = scheduleStatus[iso];
            if (typeof raw === 'string') return raw;
            const slots = getDaySlots(iso);
            if (slots.every((s) => s.status === 'booked')) return 'booked';
            if (slots.some((s) => s.status === 'pending' || s.status === 'booked')) return 'pending';
            return 'available';
        }

        function checkCustomRangeStatus(iso, startTime, endTime) {
            const raw = scheduleStatus[iso];
            if (raw === 'booked') return 'booked';
            if (raw === 'pending') return 'pending';

            if (raw && typeof raw === 'object') {
                let result = 'available';
                for (const [slotKey, status] of Object.entries(raw)) {
                    const slotStart = normalizeTime24(slotKey);
                    if (!slotStart) continue;
                    const slotEnd = addMinutes24(slotStart, sessionDurationMinutes);

                    if (rangesOverlap(startTime, endTime, slotStart, slotEnd)) {
                        if (status === 'booked') return 'booked';
                        if (status === 'pending') result = 'pending';
                    }
                }
                return result;
            }
            return 'available';
        }

        function renderJamPanel(iso) {
            if (!jamBox || !jamTitle || !jamList) return;

            const slots = getDaySlots(iso);
            const dayOverall = getDayOverallStatus(iso);

            jamBox.hidden = false;
            jamTitle.textContent = `Tanggal ${iso} — sesuaikan jam mulai & jam selesai (mengikuti pilihan klien):`;
            jamList.innerHTML = '';

            if (jamSelectedBar) jamSelectedBar.hidden = true;

            const rangeWrap = document.createElement('div');
            rangeWrap.className = 'jam-range-wrap';

            const startField = document.createElement('label');
            startField.className = 'jam-field';
            startField.textContent = 'Jam Mulai';
            const startInput = document.createElement('input');
            startInput.type = 'time';
            startInput.step = '60';
            startInput.className = 'jam-input-24h';
            startInput.value = clientSchedule.start;
            startField.appendChild(startInput);

            const sep = document.createElement('span');
            sep.className = 'jam-sep';
            sep.textContent = 's/d';

            const endField = document.createElement('label');
            endField.className = 'jam-field';
            endField.textContent = 'Jam Selesai';
            const endInput = document.createElement('input');
            endInput.type = 'time';
            endInput.step = '60';
            endInput.className = 'jam-input-24h';
            endInput.value = clientSchedule.end;
            endField.appendChild(endInput);

            const durField = document.createElement('label');
            durField.className = 'jam-field';
            durField.textContent = 'Preset Durasi';
            const durSelect = document.createElement('select');
            durSelect.className = 'jam-duration-select';
            [
                { value: '180', text: '3 Jam' },
                { value: '300', text: '5 Jam' },
                { value: '480', text: '8 Jam' },
                { value: 'custom', text: 'Manual (Ikuti Jam Selesai)' }
            ].forEach((opt) => {
                const option = document.createElement('option');
                option.value = opt.value;
                option.textContent = opt.text;
                durSelect.appendChild(option);
            });
            durSelect.value = clientSchedule.endManual ? 'custom' : String(clientSchedule.durationMinutes);
            durField.appendChild(durSelect);

            const applyBtn = document.createElement('button');
            applyBtn.type = 'button';
            applyBtn.className = 'btn';
            applyBtn.textContent = 'Gunakan Jam Ini';

            const noteEl = document.createElement('p');
            noteEl.className = 'jam-conflict-note';

            function applyRange() {
                const startNorm = normalizeTime24(startInput.value);
                const endNorm = normalizeTime24(endInput.value);

                if (!startNorm || !endNorm) {
                    noteEl.className = 'jam-conflict-note';
                    noteEl.textContent = 'Format jam tidak valid. Gunakan format 24 jam (00:00–23:59).';
                    return;
                }

                clientSchedule.start = startNorm;
                clientSchedule.end = endNorm;

                const status = checkCustomRangeStatus(iso, startNorm, endNorm);
                const rentangLabel = `${startNorm} - ${endNorm}`;

                if (status === 'booked') {
                    noteEl.className = 'jam-conflict-note';
                    noteEl.textContent = `Jam ${rentangLabel} bentrok dengan jadwal terisi (booked) pada ${iso}.`;
                    if (jamSelectedBar) jamSelectedBar.hidden = true;
                    return;
                }

                if (status === 'pending') {
                    noteEl.className = 'jam-conflict-note is-pending';
                    noteEl.textContent = `Jam ${rentangLabel} bersinggungan dengan jadwal pending pada ${iso}.`;
                } else {
                    noteEl.className = 'jam-conflict-note is-ok';
                    noteEl.textContent = `Jam ${rentangLabel} siap dikonfirmasi.`;
                }

                if (jamSelectedBar && jamSelectedText && jamWaBtn) {
                    jamSelectedText.textContent = `Pilihan klien: ${iso} · Jam ${rentangLabel} (${status})`;
                    jamWaBtn.href = buildWaUrl(
                        waPrimary,
                        `Haayy NARAKALA, saya ingin booking tanggal ${iso} jam ${rentangLabel} (status: ${status}).`
                    );
                    jamSelectedBar.hidden = false;
                }
            }

            durSelect.addEventListener('change', () => {
                if (durSelect.value === 'custom') {
                    clientSchedule.endManual = true;
                    applyRange();
                    return;
                }
                const mins = Number(durSelect.value);
                const startNorm = normalizeTime24(startInput.value) || '08:00';
                clientSchedule.endManual = false;
                clientSchedule.durationMinutes = mins;
                endInput.value = addMinutes24(startNorm, mins);
                applyRange();
            });

            startInput.addEventListener('change', () => {
                const startNorm = normalizeTime24(startInput.value);
                if (startNorm && !clientSchedule.endManual) {
                    endInput.value = addMinutes24(startNorm, clientSchedule.durationMinutes);
                }
                applyRange();
            });

            endInput.addEventListener('change', () => {
                clientSchedule.endManual = true;
                durSelect.value = 'custom';
                applyRange();
            });

            applyBtn.addEventListener('click', applyRange);

            rangeWrap.append(startField, sep, endField, durField, applyBtn);
            jamList.append(rangeWrap, noteEl);

            const busySlots = slots.filter((s) => s.status !== 'available');
            if (busySlots.length > 0 || dayOverall !== 'available') {
                const refEl = document.createElement('p');
                refEl.className = 'jam-conflict-note is-pending';
                refEl.textContent = busySlots.length > 0
                    ? `Referensi jadwal.json pada ${iso}: ${busySlots.map((s) => `${s.key} (${s.range}) = ${s.status}`).join(' · ')}.`
                    : `Referensi jadwal.json pada ${iso}: status hari ${dayOverall}.`;
                jamList.appendChild(refEl);
            }
        }

        function updateSelectedInfo(iso, overallStatus) {
            if (!calInfo) return;
            const statusText =
                overallStatus === 'booked' ? 'Terisi (Booked)' :
                overallStatus === 'pending' ? 'Sebagian Terisi / Pending' : 'Tersedia';

            const tanggalInput = document.getElementById('tanggal');
            if (tanggalInput && overallStatus !== 'booked') {
                tanggalInput.value = iso;
            }

            const waMsg = `Halo NARAKALA, saya ingin cek ketersediaan tanggal ${iso} (status: ${statusText}).`;
            calInfo.innerHTML = `
                <span>Tanggal <strong>${iso}</strong> — Status: <strong>${statusText}</strong></span>
                <a class="btn" href="${buildWaUrl(waPrimary, waMsg)}" target="_blank" rel="noopener noreferrer">
                    Tanya Tanggal Ini
                </a>
            `;
        }

        function renderCalendar() {
            calLabel.textContent = `${monthNames[viewMonth]} ${viewYear}`;
            calGrid.innerHTML = '';

            const firstDay = new Date(viewYear, viewMonth, 1).getDay();
            const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

            for (let i = 0; i < firstDay; i += 1) {
                const emptyCell = document.createElement('div');
                emptyCell.className = 'cal-day empty';
                emptyCell.setAttribute('aria-hidden', 'true');
                calGrid.appendChild(emptyCell);
            }

            for (let day = 1; day <= daysInMonth; day += 1) {
                const iso = formatIso(viewYear, viewMonth, day);
                const overall = getDayOverallStatus(iso);

                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'cal-day';
                btn.textContent = String(day);
                btn.setAttribute('aria-label', `${iso} - ${overall}`);

                if (overall === 'booked') btn.classList.add('is-booked');
                if (overall === 'pending') btn.classList.add('is-pending');
                if (iso === selectedIso) btn.classList.add('is-selected');

                btn.addEventListener('click', () => {
                    selectedIso = iso;
                    renderCalendar();
                    updateSelectedInfo(iso, overall);
                    renderJamPanel(iso);
                });

                calGrid.appendChild(btn);
            }
        }

        calPrev.addEventListener('click', () => {
            viewMonth -= 1;
            if (viewMonth < 0) {
                viewMonth = 11;
                viewYear -= 1;
            }
            renderCalendar();
        });

        calNext.addEventListener('click', () => {
            viewMonth += 1;
            if (viewMonth > 11) {
                viewMonth = 0;
                viewYear += 1;
            }
            renderCalendar();
        });

        fetch('jadwal.json', { cache: 'no-store' })
            .then((res) => (res.ok ? res.json() : {}))
            .then((data) => {
                if (data && typeof data === 'object') {
                    scheduleStatus = data;
                }
            })
            .catch(() => {
                scheduleStatus = {};
            })
            .finally(() => {
                renderCalendar();
            });
    }
});
