(function () {
    'use strict';

    // Sidebar toggle (mobile)
    const hamburger = document.querySelector('.g-hamburger');
    const sidebar = document.querySelector('.g-sidebar');
    if (hamburger && sidebar) {
        hamburger.addEventListener('click', () => sidebar.classList.toggle('open'));
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && e.target !== hamburger) {
                sidebar.classList.remove('open');
            }
        });
    }

    // Spoiler toggles
    document.querySelectorAll('.g-spoiler-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.target);
            if (!target) return;
            const open = target.classList.toggle('open');
            btn.textContent = open ? 'Hide spoilers' : 'Show spoilers';
        });
    });

    // TOC active highlighting on scroll
    const tocLinks = document.querySelectorAll('.g-toc a[href^="#"]');
    const sections = [];
    tocLinks.forEach(link => {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if (el) sections.push({ el, link });
    });

    if (sections.length) {
        const onScroll = () => {
            const scrollY = window.scrollY + 120;
            let active = sections[0];
            for (const s of sections) {
                if (s.el.offsetTop <= scrollY) active = s;
                else break;
            }
            tocLinks.forEach(l => l.classList.remove('active'));
            if (active) active.link.classList.add('active');
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Close sidebar on navigation (mobile)
    tocLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (sidebar) sidebar.classList.remove('open');
        });
    });
})();