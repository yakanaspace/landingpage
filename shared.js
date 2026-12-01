(function () {
    const STORAGE_KEY = 'yakana_lang';

    /**
     * Resolves initial language from ?lang= query parameter, localStorage,
     * browser navigator.language, or the provided default.
     * @param {'es' | 'en'} [defaultLang='es']
     * @returns {'es' | 'en'}
     */
    function getInitialLang(defaultLang = 'es') {
        try {
            const urlLang = new URLSearchParams(window.location.search).get('lang');
            if (urlLang === 'es' || urlLang === 'en') {
                localStorage.setItem(STORAGE_KEY, urlLang);
                return urlLang;
            }
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored === 'es' || stored === 'en') {
                return stored;
            }
            const browserLang = (navigator.language || '').toLowerCase();
            if (browserLang.startsWith('es')) return 'es';
            if (browserLang.startsWith('en')) return 'en';
        } catch (_) {
            // Storage may be restricted in private browsing contexts
        }
        return defaultLang;
    }

    /**
     * Persists user language choice across pages.
     * @param {'es' | 'en'} lang
     */
    function saveLang(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (_) {
            // Ignore storage errors
        }
    }

    /**
     * Initializes bilingual translation bindings and toggle controls.
     */
    function createI18nController({ translations, defaultLang = 'es', onAfterApply }) {
        let currentLang = getInitialLang(defaultLang);

        function applyLanguage(lang) {
            try {
                currentLang = lang === 'en' ? 'en' : 'es';
                saveLang(currentLang);
                document.documentElement.lang = currentLang;

                const dict = translations[currentLang];
                if (dict) {
                    if (dict.page_title) {
                        document.title = dict.page_title;
                    }
                    if (dict.meta_description) {
                        const metaDesc = document.querySelector('meta[name="description"]');
                        if (metaDesc) metaDesc.setAttribute('content', dict.meta_description);
                    }

                    document.querySelectorAll('[data-i18n]').forEach(el => {
                        const key = el.getAttribute('data-i18n');
                        if (dict[key]) {
                            el.textContent = dict[key];
                        }
                    });
                }

                const toggleLabel = currentLang === 'es' ? 'EN' : 'ES';
                const langToggle = document.getElementById('langToggle');
                const langToggleMobile = document.getElementById('langToggleMobile');
                if (langToggle) langToggle.textContent = toggleLabel;
                if (langToggleMobile) langToggleMobile.textContent = toggleLabel;

                if (typeof onAfterApply === 'function') {
                    onAfterApply(currentLang);
                }
            } catch (err) {
                console.error('Error applying language:', err);
            }
        }

        function toggleLanguage() {
            applyLanguage(currentLang === 'es' ? 'en' : 'es');
        }

        const langToggle = document.getElementById('langToggle');
        const langToggleMobile = document.getElementById('langToggleMobile');
        if (langToggle) langToggle.addEventListener('click', toggleLanguage);
        if (langToggleMobile) langToggleMobile.addEventListener('click', toggleLanguage);

        applyLanguage(currentLang);

        return {
            getLang: () => currentLang,
            applyLanguage,
            toggleLanguage
        };
    }

    /**
     * Initializes accessible mobile dropdown menu controls.
     */
    function initMobileMenu() {
        const btn = document.getElementById('mobileMenuBtn');
        const menu = document.getElementById('mobileMenu');
        if (!btn || !menu) return;

        function setOpen(isOpen) {
            menu.classList.toggle('hidden', !isOpen);
            btn.setAttribute('aria-expanded', String(isOpen));
        }

        btn.addEventListener('click', () => {
            setOpen(menu.classList.contains('hidden'));
        });

        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
                setOpen(false);
                btn.focus();
            }
        });
    }

    window.YakanaUI = {
        getInitialLang,
        createI18nController,
        initMobileMenu
    };
})();
