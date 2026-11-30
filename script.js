/* ==========================================================================
   Mind Vault — Interactive Logic, i18n (EN/ES), & Client-Side SHA-256 Demo
   ========================================================================== */

(function () {
    'use strict';

    const translations = {
        en: {
            'nav.features': 'Features',
            'nav.howItWorks': 'How it Works',
            'nav.faq': 'FAQ',
            'nav.about': 'About Me',
            'nav.github': 'GitHub',

            'hero.eyebrow': 'Stateless • Offline • Open Source',
            'hero.title': 'Your Mind is Your Fortress.',
            'hero.subtitle': "The only password manager that doesn't manage passwords.",
            'hero.summary': 'Mind Vault is a stateless password generator that creates unique SHA-256 passwords without storing them anywhere—no database, no cloud, 100% offline.',
            'hero.ctaInstall': 'Install for Chrome',
            'hero.ctaAndroid': 'Test Android App (Beta)',
            'hero.ctaSource': 'View Source Code',
            'hero.meta': 'Version 1.0 • Free & Open Source (GPLv3)',
            'hero.cardStatus': '100% Offline',
            'hero.cardSeedLabel': 'Master Seed (In Your Head)',
            'hero.cardServiceLabel': 'Service Domain',
            'hero.cardHashLabel': 'Deterministic SHA-256 Output',
            'hero.cardFooterLeft': '0 bytes stored',
            'hero.cardFooterRight': 'No cloud sync',

            'features.title': 'Why is Mind Vault More Secure Than Traditional Password Managers?',
            'features.subtitle': 'Traditional vaults are high-value targets. Mind Vault eliminates the vault altogether.',
            'features.f1Title': 'No Database',
            'features.f1Desc': "Hackers can't steal what doesn't exist. We don't store your passwords; we calculate them mathematically on the fly.",
            'features.f2Title': 'SHA-256 Cryptography',
            'features.f2Desc': 'Military-grade cryptographic hashing ensures that your Master Seed generates a unique, complex password for every site.',
            'features.f3Title': '100% Offline',
            'features.f3Desc': 'Mind Vault runs locally in your browser. No data ever leaves your device. No cloud syncing required.',

            'how.title': 'How Does Mind Vault Generate Passwords Without Storing Them?',
            'how.subtitle': "It's simple determinism. Input the same seed and service, get the same password—every time, without saving anything.",
            'how.s1Title': 'Enter Master Seed',
            'how.s1Desc': 'Your secret phrase (only you know it).',
            'how.s2Title': 'Enter Service Name',
            'how.s2Desc': 'The domain of the website (e.g., "google.com").',
            'how.s3Title': 'Generate Hash',
            'how.s3Desc': 'Mind Vault calculates a unique password using SHA-256.',

            'demo.title': 'Try Determinism Live (SHA-256)',
            'demo.badge': 'Runs Locally in Browser',
            'demo.seedLabel': 'Test Master Seed',
            'demo.serviceLabel': 'Service Domain',
            'demo.outputLabel': 'Generated SHA-256 Digest',
            'demo.copy': 'Copy',
            'demo.copied': 'Copied',
            'demo.note': 'Change either input and watch the hash transform completely. Re-enter the same values anytime to reproduce the exact same result—zero storage required.',

            'tiers.title': 'How Can I Use Different Security Levels for My Passwords?',
            'tiers.subtitle': "You don't have to use the same Master Seed for everything. Create security tiers to limit exposure if a low-priority account is compromised:",
            'tiers.lowBadge': 'Low Tier Security',
            'tiers.lowDesc': 'Use a <strong>simple seed</strong> (e.g., <code>movies</code>) for low-risk sites like Netflix, Newsletters, or Forums.',
            'tiers.highBadge': 'High Tier Security',
            'tiers.highDesc': 'Use a <strong>complex seed</strong> (e.g., <code>MySafeBank$2025!</code>) <strong>exclusively</strong> for high-value accounts like Banking, Email, and Cloud Storage.',
            'tiers.benefit': '<strong>The Benefit?</strong> If you ever compromise your "leisure" seed, your high-tier accounts remain armored with a completely different, dedicated seed.',

            'faq.title': 'Frequently Asked Questions',
            'faq.subtitle': 'Everything you need to know about stateless password generation.',
            'faq.q1': 'How does Mind Vault work without storing passwords?',
            'faq.a1': 'Mind Vault uses deterministic password generation with SHA-256 encryption. You provide a master seed and service name, and it mathematically calculates the same unique password every time—without ever saving it.',
            'faq.q2': "Is Mind Vault safe if it doesn't store passwords?",
            'faq.a2': "Yes. Mind Vault is actually safer because there's no database to hack. Passwords are generated on-demand using cryptographic hashing (SHA-256), so even if someone accesses your device, they can't steal a password vault that doesn't exist.",
            'faq.q3': 'Can Mind Vault work completely offline?',
            'faq.a3': 'Yes. Mind Vault runs 100% locally in your browser with no internet connection required. All password generation happens on your device using client-side JavaScript.',
            'faq.q4': 'Why is a strong password necessary when I use Two-Factor Authentication (2FA)?',
            'faq.a4': '2FA methods (like SMS) can be vulnerable to phishing, SIM swapping, or interception. Your complex password is the crucial <strong>first line of defense</strong>. If a hacker compromises your 2FA, a weak password means instant access. Mind Vault ensures you always have an unbreakable base layer of security.',
            'faq.q5': 'What are the risks of using Biometrics (Face ID / Fingerprint)?',
            'faq.a5': 'Biometrics are convenient but suffer from a critical flaw: they cannot be changed. Advanced deepfake technology and sophisticated hardware can replicate facial or fingerprint data. If your biometric data is compromised, it is compromised forever. Mind Vault allows you to change your Master Seed instantly if you ever suspect a breach.',

            'about.role': 'IT & Systems Architect • Barcelona',
            'about.title': 'About the Developer',
            'about.lead': "Hi, I'm <strong>Guillermo Vélez</strong>,",
            'about.p1': "I live in Barcelona (Spain) and with over 20 years of experience working in IT and systems architecture, I consider myself fortunate for the opportunities life has given me. My passion is to contribute to society in the only way I know and can: by creating solutions that make people's digital lives safer and easier.",
            'about.p2': "I built <strong>Mind Vault</strong> because I believe privacy is a right, not a luxury product. I'm not doing this for profit; money is just a means to keep building useful tools. If this tool helps you protect your data, my goal is achieved.",
            'about.coffee': 'Buy me a coffee',

            'footer.copy': '© 2025 Mind Vault. Open Source (GPLv3).',
            'footer.privacy': 'Privacy Policy',
            'footer.chrome': 'Chrome Web Store',
            'footer.android': 'Android Beta'
        },
        es: {
            'nav.features': 'Características',
            'nav.howItWorks': 'Cómo Funciona',
            'nav.faq': 'FAQ',
            'nav.about': 'Sobre Mí',
            'nav.github': 'GitHub',

            'hero.eyebrow': 'Sin Estado • Offline • Código Abierto',
            'hero.title': 'Tu Mente es Tu Fortaleza.',
            'hero.subtitle': 'El único gestor de contraseñas que no gestiona contraseñas.',
            'hero.summary': 'Mind Vault es un generador de contraseñas "stateless" (sin estado) que crea claves SHA-256 únicas sin almacenarlas en ningún lugar: sin base de datos, sin nube, 100% offline.',
            'hero.ctaInstall': 'Instalar para Chrome',
            'hero.ctaAndroid': 'Probar App Android (Beta)',
            'hero.ctaSource': 'Ver Código Fuente',
            'hero.meta': 'Versión 1.0 • Gratis y de Código Abierto (GPLv3)',
            'hero.cardStatus': '100% Offline',
            'hero.cardSeedLabel': 'Semilla Maestra (En Tu Mente)',
            'hero.cardServiceLabel': 'Dominio del Servicio',
            'hero.cardHashLabel': 'Salida Determinista SHA-256',
            'hero.cardFooterLeft': '0 bytes guardados',
            'hero.cardFooterRight': 'Sin nube',

            'features.title': '¿Por Qué Confiar en Mind Vault?',
            'features.subtitle': 'Las bóvedas tradicionales son un objetivo prioritario. Mind Vault elimina la bóveda por completo.',
            'features.f1Title': 'Sin Base de Datos',
            'features.f1Desc': 'Los hackers no pueden robar lo que no existe. No almacenamos tus contraseñas; las calculamos matemáticamente sobre la marcha.',
            'features.f2Title': 'Cifrado SHA-256',
            'features.f2Desc': 'Criptografía de grado militar que asegura que tu Semilla Maestra genera una contraseña única y compleja para cada sitio.',
            'features.f3Title': '100% Desconectado',
            'features.f3Desc': 'Mind Vault se ejecuta localmente en tu navegador. Ningún dato abandona tu dispositivo. No se requiere sincronización en la nube.',

            'how.title': 'Las Matemáticas Detrás de la Magia',
            'how.subtitle': 'Es un simple determinismo. Ingresa la misma semilla y servicio, obtén la misma contraseña—siempre, sin guardar nada.',
            'how.s1Title': 'Ingresa Semilla Maestra',
            'how.s1Desc': 'Tu frase secreta (solo tú la conoces).',
            'how.s2Title': 'Ingresa Nombre del Servicio',
            'how.s2Desc': 'El dominio del sitio web (ej: "google.com").',
            'how.s3Title': 'Generar Hash',
            'how.s3Desc': 'Mind Vault calcula una contraseña única usando SHA-256.',

            'demo.title': 'Prueba el Determinismo en Vivo (SHA-256)',
            'demo.badge': 'Se Ejecuta Localmente',
            'demo.seedLabel': 'Semilla Maestra de Prueba',
            'demo.serviceLabel': 'Dominio del Servicio',
            'demo.outputLabel': 'Hash SHA-256 Generado',
            'demo.copy': 'Copiar',
            'demo.copied': 'Copiado',
            'demo.note': 'Modifica cualquiera de los campos y observa cómo cambia el hash por completo. Vuelve a escribir los mismos valores para obtener exactamente el mismo resultado—sin guardar nada.',

            'tiers.title': '¿Cómo Puedo Usar Diferentes Niveles de Seguridad?',
            'tiers.subtitle': 'No tienes que usar la misma Semilla Maestra para todo. Crea niveles de seguridad para limitar la exposición si una cuenta de baja prioridad se ve comprometida:',
            'tiers.lowBadge': 'Nivel de Seguridad Bajo',
            'tiers.lowDesc': 'Usa una <strong>semilla simple</strong> (ej: <code>peliculas</code>) para sitios de bajo riesgo como Netflix, Boletines o Foros.',
            'tiers.highBadge': 'Nivel de Seguridad Alto',
            'tiers.highDesc': 'Usa una <strong>semilla compleja</strong> (ej: <code>MiBancoSeguro$2025!</code>) <strong>exclusivamente</strong> para cuentas de alto valor como Banca, Correo Electrónico y Almacenamiento en la Nube.',
            'tiers.benefit': '<strong>¿El Beneficio?</strong> Si alguna vez comprometes tu semilla de "ocio", tus cuentas de nivel alto seguirán blindadas con una semilla completamente diferente y dedicada.',

            'faq.title': 'Preguntas Frecuentes (FAQ)',
            'faq.subtitle': 'Todo lo que necesitas saber sobre la generación de contraseñas sin estado.',
            'faq.q1': '¿Cómo funciona Mind Vault sin guardar contraseñas?',
            'faq.a1': 'Mind Vault utiliza generación de contraseñas determinista con cifrado SHA-256. Proporcionas una semilla maestra y un nombre de servicio, y calcula matemáticamente la misma contraseña única cada vez, sin guardarla nunca.',
            'faq.q2': '¿Es seguro si no guarda contraseñas?',
            'faq.a2': 'Sí. Mind Vault es de hecho más seguro porque no hay una base de datos que hackear. Las contraseñas se generan bajo demanda usando hashing criptográfico (SHA-256), por lo que incluso si alguien accede a tu dispositivo, no puede robar una bóveda de contraseñas que no existe.',
            'faq.q3': '¿Puede Mind Vault funcionar completamente offline?',
            'faq.a3': 'Sí. Mind Vault se ejecuta 100% localmente en tu navegador sin requerir conexión a internet. Toda la generación de contraseñas ocurre en tu dispositivo usando JavaScript del lado del cliente.',
            'faq.q4': '¿Por qué es necesaria una contraseña fuerte si uso Autenticación de Dos Factores (2FA)?',
            'faq.a4': 'Los métodos 2FA (como el SMS) son vulnerables a phishing, SIM swapping o intercepción. Tu contraseña compleja es la <strong>primera línea de defensa</strong> crucial. Si un atacante compromete tu 2FA, una contraseña débil significa acceso instantáneo. Mind Vault te proporciona una base de seguridad inquebrantable.',
            'faq.q5': '¿Cuáles son los riesgos de usar Datos Biométricos (Face ID / Huella)?',
            'faq.a5': 'Los datos biométricos son convenientes, pero tienen una falla crítica: no se pueden cambiar. La tecnología deepfake avanzada y el hardware sofisticado pueden replicar datos faciales o huellas dactilares. Si tu dato biométrico se ve comprometido, lo está para siempre. Mind Vault te permite cambiar tu Semilla Maestra instantáneamente si sospechas una brecha.',

            'about.role': 'Arquitecto de Sistemas y TI • Barcelona',
            'about.title': 'Sobre el Desarrollador',
            'about.lead': 'Hola, soy <strong>Guillermo Vélez</strong>,',
            'about.p1': 'Vivo en Barcelona (España) y con más de 20 años de experiencia trabajando en IT y arquitectura de sistemas, me considero afortunado por las oportunidades que la vida me ha dado. Mi pasión es contribuir a la sociedad de la única forma que sé y puedo: creando soluciones que hagan las vidas digitales de las personas más seguras y fáciles.',
            'about.p2': 'Construí <strong>Mind Vault</strong> porque creo que la privacidad es un derecho, no un producto de lujo. No hago esto con fines de lucro; el dinero es solo un medio para seguir construyendo herramientas útiles. Si esta herramienta te ayuda a proteger tus datos, mi objetivo está cumplido.',
            'about.coffee': 'Invítame un café',

            'footer.copy': '© 2025 Mind Vault. Código Abierto (GPLv3).',
            'footer.privacy': 'Política de Privacidad',
            'footer.chrome': 'Chrome Web Store',
            'footer.android': 'Android Beta'
        }
    };

    let currentLang = 'en';

    function applyLanguage(lang) {
        if (!translations[lang]) lang = 'en';
        currentLang = lang;
        document.documentElement.lang = lang;

        const dict = translations[lang];
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        document.querySelectorAll('.lang-btn').forEach((btn) => {
            const isSelected = btn.getAttribute('data-lang') === lang;
            btn.setAttribute('aria-pressed', String(isSelected));
        });

        try {
            localStorage.setItem('mindvault_lang', lang);
        } catch (_) {
            // Ignore storage errors in restricted contexts
        }
    }

    function initLanguage() {
        let saved = 'en';
        try {
            const stored = localStorage.getItem('mindvault_lang');
            if (stored === 'en' || stored === 'es') saved = stored;
        } catch (_) {
            // Default to en
        }

        document.querySelectorAll('.lang-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                applyLanguage(btn.getAttribute('data-lang'));
            });
        });

        applyLanguage(saved);
    }

    function initMobileNav() {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const drawer = document.getElementById('mobile-drawer');
        if (!menuBtn || !drawer) return;

        function setOpen(open) {
            menuBtn.setAttribute('aria-expanded', String(open));
            drawer.classList.toggle('is-open', open);
        }

        menuBtn.addEventListener('click', () => {
            const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
            setOpen(!isOpen);
        });

        drawer.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setOpen(false);
        });
    }

    function initFaq() {
        const buttons = document.querySelectorAll('.faq-question');
        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const expanded = btn.getAttribute('aria-expanded') === 'true';
                const targetId = btn.getAttribute('aria-controls');
                const panel = document.getElementById(targetId);

                // Close other open items
                buttons.forEach((otherBtn) => {
                    if (otherBtn !== btn) {
                        otherBtn.setAttribute('aria-expanded', 'false');
                        const otherPanel = document.getElementById(otherBtn.getAttribute('aria-controls'));
                        if (otherPanel) otherPanel.hidden = true;
                    }
                });

                btn.setAttribute('aria-expanded', String(!expanded));
                if (panel) panel.hidden = expanded;
            });
        });
    }

    async function computeSha256(text) {
        const encoder = new TextEncoder();
        const data = encoder.encode(text);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    }

    function initDemo() {
        const seedInput = document.getElementById('demo-seed');
        const serviceInput = document.getElementById('demo-service');
        const outputEl = document.getElementById('demo-output');
        const toggleVisBtn = document.getElementById('demo-toggle-vis');
        const copyBtn = document.getElementById('demo-copy-btn');

        if (!seedInput || !serviceInput || !outputEl) return;

        async function updateHash() {
            const seed = seedInput.value;
            const service = serviceInput.value.trim().toLowerCase();
            if (!seed && !service) {
                outputEl.textContent = '—';
                return;
            }
            if (!window.crypto || !window.crypto.subtle) {
                outputEl.textContent = 'Web Crypto API requires HTTPS or localhost.';
                return;
            }
            const digest = await computeSha256(`${seed}:${service}`);
            outputEl.textContent = digest.slice(0, 24);
        }

        seedInput.addEventListener('input', updateHash);
        serviceInput.addEventListener('input', updateHash);

        if (toggleVisBtn) {
            toggleVisBtn.addEventListener('click', () => {
                const isPassword = seedInput.type === 'password';
                seedInput.type = isPassword ? 'text' : 'password';
                toggleVisBtn.setAttribute('aria-label', isPassword ? 'Hide seed' : 'Show seed');
            });
        }

        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                const value = outputEl.textContent;
                if (!value || value === '—') return;
                try {
                    await navigator.clipboard.writeText(value);
                    const labelSpan = copyBtn.querySelector('span');
                    if (labelSpan) {
                        labelSpan.textContent = translations[currentLang]['demo.copied'];
                        setTimeout(() => {
                            labelSpan.textContent = translations[currentLang]['demo.copy'];
                        }, 1600);
                    }
                } catch (_) {
                    // Clipboard unavailable
                }
            });
        }

        updateHash();
    }

    document.addEventListener('DOMContentLoaded', () => {
        initLanguage();
        initMobileNav();
        initFaq();
        initDemo();
    });
})();
