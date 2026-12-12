(function () {
    var header = document.querySelector('header');
    var toggle = document.querySelector('.toggle');
    var menu = document.getElementById('menu');
    var yearEl = document.getElementById('year');

    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    if (header) {
        var syncHeader = function () {
            header.classList.toggle('scrolled', window.scrollY > 8);
        };
        syncHeader();
        window.addEventListener('scroll', syncHeader, { passive: true });
    }

    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            var open = menu.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        });

        menu.addEventListener('click', function (e) {
            if (e.target && e.target.tagName === 'A') {
                menu.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.setAttribute('aria-label', 'Abrir menú');
            }
        });
    }

    var items = document.querySelectorAll('.reveal');
    if (items.length > 0) {
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (en) {
                        if (en.isIntersecting) {
                            en.target.classList.add('in');
                            io.unobserve(en.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
            );
            items.forEach(function (el) {
                io.observe(el);
            });
        } else {
            items.forEach(function (el) {
                el.classList.add('in');
            });
        }
    }

    document.querySelectorAll('.card').forEach(function (c) {
        c.addEventListener('pointermove', function (e) {
            var r = c.getBoundingClientRect();
            c.style.setProperty('--mx', e.clientX - r.left + 'px');
            c.style.setProperty('--my', e.clientY - r.top + 'px');
        });
    });

    var assistantBtn = document.getElementById('contact-assistant-btn');
    if (assistantBtn) {
        assistantBtn.addEventListener('click', function () {
            var u = 'brucepacheco';
            var d = 'muse.ai';
            var subject = 'Contacto para Bruce Pacheco';
            var body = 'Hola, Filomeno:\nQuiero contactar a Bruce Pacheco.\nMi nombre:\nMotivo:';
            window.location.href =
                'mailto:' + u + '@' + d + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        });
    }
})();
