document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 3. CABEÇALHO AO ROLAR
    // ==========================================================================

    const header = document.getElementById('main-header');

    function atualizarCabecalho() {
        if (!header) {
            return;
        }

        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', atualizarCabecalho, {
        passive: true
    });

    atualizarCabecalho();

    // ==========================================================================
    // 4. MENU RESPONSIVO
    // ==========================================================================

    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    function fecharMenu() {
        if (menuToggle) {
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }

        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }

    if (menuToggle && navMenu) {
        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.addEventListener('click', () => {
            const menuAberto = navMenu.classList.toggle('active');

            menuToggle.classList.toggle('active', menuAberto);

            menuToggle.setAttribute(
                'aria-expanded',
                String(menuAberto)
            );
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', fecharMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu?.classList.contains('active')) {
            fecharMenu();
            menuToggle.focus();
        }
    });

    document.addEventListener('click', (evento) => {
        if (
            navMenu &&
            menuToggle &&
            navMenu.classList.contains('active') &&
            !navMenu.contains(evento.target) &&
            !menuToggle.contains(evento.target)
        ) {
            fecharMenu();
        }
    });

    // ==========================================================================
    // 5. LINK ATIVO DO MENU
    // ==========================================================================

    const secoesDoMenu = document.querySelectorAll(
        'section[id]'
    );

    function atualizarLinkAtivo() {
        let secaoAtual = '';

        secoesDoMenu.forEach((secao) => {
            const topoDaSecao = secao.offsetTop - 160;
            const alturaDaSecao = secao.offsetHeight;

            if (
                window.scrollY >= topoDaSecao &&
                window.scrollY < topoDaSecao + alturaDaSecao
            ) {
                secaoAtual = secao.id;
            }
        });

        navLinks.forEach((link) => {
            const destino = link.getAttribute('href');

            link.classList.toggle(
                'active',
                destino === `#${secaoAtual}`
            );
        });
    }

    window.addEventListener('scroll', atualizarLinkAtivo, {
        passive: true
    });

    atualizarLinkAtivo();

    // ==========================================================================
    // 7. SLIDER DOS DEPOIMENTOS
    // ==========================================================================

    function configurarSlider(
        sliderId,
        botaoAnteriorId,
        botaoProximoId
    ) {
        const slider = document.getElementById(sliderId);
        const botaoAnterior =
            document.getElementById(botaoAnteriorId);
        const botaoProximo =
            document.getElementById(botaoProximoId);

        if (
            !slider ||
            !botaoAnterior ||
            !botaoProximo
        ) {
            return;
        }

        const cartoes = Array.from(
            slider.querySelectorAll('.depoimento-card-v2')
        );

        if (cartoes.length === 0) {
            return;
        }

        let indiceAtual = cartoes.findIndex((cartao) => {
            return cartao.classList.contains('active');
        });

        if (indiceAtual < 0) {
            indiceAtual = 0;
        }

        function mostrarCartao(indice) {
            cartoes.forEach((cartao, posicao) => {
                const cartaoAtivo = posicao === indice;

                cartao.classList.toggle(
                    'active',
                    cartaoAtivo
                );

                cartao.setAttribute(
                    'aria-hidden',
                    String(!cartaoAtivo)
                );
            });

            const wrapper = slider.closest(
                '.slider-wrapper-dep'
            );

            if (wrapper) {
                wrapper.scrollTop = 0;
            }
        }

        botaoProximo.addEventListener('click', () => {
            indiceAtual =
                (indiceAtual + 1) % cartoes.length;

            mostrarCartao(indiceAtual);
        });

        botaoAnterior.addEventListener('click', () => {
            indiceAtual =
                (indiceAtual - 1 + cartoes.length) %
                cartoes.length;

            mostrarCartao(indiceAtual);
        });

        mostrarCartao(indiceAtual);
    }

    configurarSlider(
        'slider-clientes',
        'prev-cliente',
        'next-cliente'
    );

    configurarSlider(
        'slider-alunas',
        'prev-aluna',
        'next-aluna'
    );

    // ==========================================================================
    // 8. AMPLIAÇÃO DAS FOTOS DOS PROCEDIMENTOS
    // ==========================================================================

    const beauty = document.querySelector('.beauty-interlude');
    const detailSwitch = beauty?.querySelector('.detail-switch');
    if (beauty && detailSwitch) {
        const detailButtons = [...detailSwitch.querySelectorAll('button')];
        detailSwitch.hidden = false;
        detailButtons.forEach((button) => {
            button.addEventListener('click', () => {
                if (button.getAttribute('aria-pressed') === 'true') return;
                const focus = button.dataset.detail;
                beauty.dataset.focus = focus;
                detailButtons.forEach((item) => {
                    item.setAttribute('aria-pressed', String(item === button));
                });
                const pausado = document.documentElement.getAttribute('data-acc-motion') === 'true';
                if (!pausado && window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    const caption = beauty.querySelector('.detail-' + focus + ' figcaption');
                    gsap.fromTo(caption, { opacity: .4, y: 5 }, {
                        opacity: 1, y: 0, duration: .45, overwrite: true, clearProps: 'opacity,transform'
                    });
                }
            });
        });
    }

    const fotoModal = document.getElementById('foto-modal');

    const fotoModalImagem =
        document.getElementById('foto-modal-imagem');

    const fotoModalLegenda =
        document.getElementById('foto-modal-legenda');

    const fotoModalFechar =
        document.getElementById('foto-modal-fechar');

    const fotosProcedimentos = document.querySelectorAll(
        '.procedimentos-galeria img'
    );

    let elementoAnterior = null;

    function abrirFoto(foto) {
        if (
            !fotoModal ||
            !fotoModalImagem ||
            !fotoModalLegenda ||
            !fotoModalFechar
        ) {
            return;
        }

        elementoAnterior = document.activeElement;

        fotoModalImagem.src =
            foto.currentSrc || foto.src;

        fotoModalImagem.alt =
            foto.alt || 'Foto ampliada do procedimento';

        fotoModalLegenda.textContent =
            foto.alt || 'Resultado do procedimento';

        fotoModal.classList.add('aberto');

        fotoModal.setAttribute(
            'aria-hidden',
            'false'
        );

        document.body.classList.add('modal-aberto');

        fotoModalFechar.focus();
        const pausado = document.documentElement.getAttribute('data-acc-motion') === 'true';
        if (!pausado && window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.fromTo(fotoModalImagem, { autoAlpha: 0, scale: 0.96 }, {
                autoAlpha: 1, scale: 1, duration: 0.48, ease: 'power3.out', overwrite: true
            });
        }
    }

    function fecharFoto() {
        if (
            !fotoModal ||
            !fotoModalImagem
        ) {
            return;
        }

        fotoModal.classList.remove('aberto');

        fotoModal.setAttribute(
            'aria-hidden',
            'true'
        );

        document.body.classList.remove('modal-aberto');

        setTimeout(() => {
            if (!fotoModal.classList.contains('aberto')) {
                fotoModalImagem.removeAttribute('src');
            }
        }, 300);

        if (
            elementoAnterior &&
            typeof elementoAnterior.focus === 'function'
        ) {
            elementoAnterior.focus();
        }
    }

    if (
        fotoModal &&
        fotoModalImagem &&
        fotoModalLegenda &&
        fotoModalFechar
    ) {
        fotosProcedimentos.forEach((foto) => {
            foto.setAttribute('tabindex', '0');
            foto.setAttribute('role', 'button');

            foto.setAttribute(
                'aria-label',
                `Ampliar ${foto.alt || 'foto do procedimento'}`
            );

            foto.addEventListener('click', (evento) => {
                evento.preventDefault();
                evento.stopPropagation();

                abrirFoto(foto);
            });

            foto.addEventListener('keydown', (evento) => {
                if (
                    evento.key === 'Enter' ||
                    evento.key === ' '
                ) {
                    evento.preventDefault();
                    evento.stopPropagation();

                    abrirFoto(foto);
                }
            });
        });

        fotoModalFechar.addEventListener(
            'click',
            fecharFoto
        );

        fotoModal.addEventListener('click', (evento) => {
            if (evento.target === fotoModal) {
                fecharFoto();
            }
        });

        document.addEventListener('keydown', (evento) => {
            if (
                evento.key === 'Escape' &&
                fotoModal.classList.contains('aberto')
            ) {
                fecharFoto();
            }
        });
    }

});

// ==========================================================================
// MOVIMENTO EDITORIAL (GSAP + SCROLLTRIGGER COM CONTROLE DE ACESSIBILIDADE)
// ==========================================================================

let gsapAccMedia = null;

function sincronizarMovimentoGSAP(pausar) {
    if (!window.gsap) return;

    if (gsapAccMedia) {
        gsapAccMedia.revert();
        gsapAccMedia = null;
    }

    if (pausar) {
        gsap.globalTimeline.pause();
        if (window.ScrollTrigger) {
            ScrollTrigger.getAll().forEach((st) => st.disable(false));
        }
        return;
    }

    if (window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.getAll().forEach((st) => st.enable(false));
    }

    gsapAccMedia = gsap.matchMedia();

    gsapAccMedia.add("(prefers-reduced-motion: no-preference)", () => {
        const preloader = document.querySelector("#preloader");
        const playIntro = window.scrollY < 30 && !location.hash;
        if (playIntro && preloader) preloader.hidden = false;

        const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (playIntro && preloader) {
            hero.from(".loader-logo", { autoAlpha: 0, y: 14, duration: 0.35 })
                .to(preloader, {
                    autoAlpha: 0,
                    duration: 0.3,
                    onComplete: () => { preloader.hidden = true; }
                }, 0.46);
        }

        const opening = playIntro ? 0.55 : 0;
        hero.from(".hero-subtitle", { y: 12, autoAlpha: 0, duration: 0.52 }, opening)
            .from(".hero-line b", { yPercent: 120, duration: 0.85, stagger: 0.105 }, opening + 0.08)
            .from(".hero-text, .hero-buttons, .hero-badges", {
                y: 17, autoAlpha: 0, duration: 0.58, stagger: 0.08, clearProps: "transform,opacity,visibility"
            }, opening + 0.33)
            .from(".hero-img-wrapper", {
                clipPath: "inset(12% 0 100% 0 round 45% 45% 0 0)", duration: 1.02
            }, opening)
            .from(".hero-img", { scale: 1.13, duration: 1.25 }, opening)
            .from(".beauty-float", {
                autoAlpha: 0, y: 24, scale: 0.88, stagger: 0.15, duration: 0.75
            }, opening + 0.39);

        if (window.ScrollTrigger) {
            gsap.to(".reading-progress", {
                scaleX: 1, ease: "none",
                scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.25 }
            });

            gsap.utils.toArray(".section-header, .sobre-info, .localizacao-info, .beauty-editorial-copy").forEach((group) => {
                gsap.from(group.children, {
                    autoAlpha: 0, y: 28, duration: 0.69, stagger: 0.085, ease: "power3.out",
                    scrollTrigger: { trigger: group, start: "top 92%", once: true },
                    clearProps: "transform,opacity,visibility"
                });
            });

            gsap.utils.toArray(".sobre-img-box, .curso-img-lateral").forEach((frame, index) => {
                gsap.from(frame, {
                    clipPath: index % 2 ? "inset(0 96% 0 0)" : "inset(0 0 96% 0)",
                    duration: 1.02, ease: "power3.inOut",
                    scrollTrigger: { trigger: frame, start: "top 94%", once: true },
                    clearProps: "clipPath"
                });
            });

            gsap.timeline({
                defaults: { duration: 1.05, ease: "power3.inOut", clearProps: "clipPath" },
                scrollTrigger: { trigger: ".beauty-composition", start: "top 85%", once: true }
            })
                .from(".detail-brow .detail-photo", { clipPath: "inset(0 0 100% 0)" }, 0)
                .from(".detail-lips .detail-photo", { clipPath: "inset(100% 0 0 0)" }, 0.16);

            ScrollTrigger.batch(".curso-info-lateral, .procedimento-foto-card", {
                start: "top 96%",
                once: true,
                onEnter: (items) => gsap.from(items, {
                    y: 18, autoAlpha: 0, duration: 0.49, stagger: 0.075,
                    ease: "power2.out", clearProps: "transform,opacity,visibility"
                })
            });

            document.fonts.ready.then(() => ScrollTrigger.refresh());
        }

        return () => {
            if (preloader) preloader.hidden = true;
        };
    });

    gsapAccMedia.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", () => {
        if (!window.ScrollTrigger) return;
        gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 0.75 }
        })
            .to(".hero-image-container", { yPercent: 14 }, 0)
            .to(".hero-content", { yPercent: -9 }, 0)
            .to(".beauty-float-lips", { yPercent: -40, xPercent: -23, rotation: 15 }, 0)
            .to(".beauty-float-brow", { yPercent: 39, xPercent: 18, rotation: -12 }, 0);

        gsap.to(".detail-lips", {
            yPercent: -9, ease: "none",
            scrollTrigger: { trigger: ".beauty-interlude", start: "top bottom", end: "bottom top", scrub: 0.7 }
        });
    });

    gsapAccMedia.add("(max-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (!window.ScrollTrigger) return;
        gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: ".hero-image-container", start: "top 82%", end: "bottom 20%", scrub: 0.42 }
        })
            .to(".beauty-float-lips", { yPercent: -23, rotation: 9 }, 0)
            .to(".beauty-float-brow", { yPercent: 22, rotation: -7 }, 0);
    });

    gsap.globalTimeline.resume();
    if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    let inicial = false;
    try {
        const salvo = JSON.parse(localStorage.getItem("pp_acc") || "{}");
        inicial = Boolean(salvo.motion);
    } catch (e) {}
    sincronizarMovimentoGSAP(inicial);
});

/* ================= ACESSIBILIDADE (DOIS BOTÕES: MENU + FLUTUANTE) ================= */
document.addEventListener("DOMContentLoaded", function () {
    const html = document.documentElement;
    const btnFloat = document.getElementById("acc-btn");
    const btnHeader = document.getElementById("acc-btn-header");
    const buttons = [btnFloat, btnHeader].filter(Boolean);
    const panel = document.getElementById("acc-panel");
    const closeBtn = document.getElementById("acc-close");

    if (buttons.length === 0 || !panel) return;

    let ultimoBotaoAcionado = btnFloat || btnHeader;
    const ACC_KEY = "pp_acc";
    const defaults = { mode: "padrao", font: 100, links: false, motion: false };
    let acc = { ...defaults };

    try {
        acc = { ...defaults, ...JSON.parse(localStorage.getItem(ACC_KEY) || "{}") };
    } catch (e) {}

    function applyAcc() {
        html.setAttribute("data-acc-mode", acc.mode);
        html.setAttribute("data-acc-links", String(acc.links));
        html.setAttribute("data-acc-motion", String(acc.motion));

        // 1. Escala de fonte limpa sem deixar zoom preso ao restaurar
        const scale = acc.font / 100;
        html.style.setProperty("--acc-font-scale", String(scale));
        html.style.fontSize = (16 * scale) + "px";

        const mainEl = document.querySelector("main");
        if (mainEl) {
            mainEl.style.zoom = acc.font === 100 ? "" : String(scale);
        }

        // 2. Pausa ou retoma GSAP e ScrollTrigger de forma completa
        sincronizarMovimentoGSAP(Boolean(acc.motion));

        document.querySelectorAll("[data-acc-mode]").forEach((el) => {
            el.setAttribute("aria-pressed", String(el.dataset.accMode === acc.mode));
        });

        const linksBtn = document.getElementById("acc-links");
        const motionBtn = document.getElementById("acc-motion");
        const rstBtn = document.getElementById("acc-font-rst");

        if (linksBtn) linksBtn.setAttribute("aria-pressed", String(acc.links));
        if (motionBtn) motionBtn.setAttribute("aria-pressed", String(acc.motion));
        if (rstBtn) rstBtn.textContent = acc.font + "%";

        try {
            localStorage.setItem(ACC_KEY, JSON.stringify(acc));
        } catch (e) {}
    }

    function togglePanel(abrir, origemBotao = null) {
        panel.hidden = !abrir;
        panel.style.display = abrir ? "block" : "none";
        buttons.forEach((b) => b.setAttribute("aria-expanded", String(abrir)));

        if (abrir) {
            const veioDoTopo = origemBotao === btnHeader;
            panel.classList.toggle("acc-panel--top", veioDoTopo);

            // Move o foco direto para a primeira configuração dentro do painel para o NVDA anunciar na hora
            const primeiroControle =
                panel.querySelector("[data-acc-mode]") ||
                panel.querySelector("button, [tabindex]");
            if (primeiroControle && typeof primeiroControle.focus === "function") {
                requestAnimationFrame(() => primeiroControle.focus());
            }
        } else {
            panel.classList.remove("acc-panel--top");
        }
    }

    buttons.forEach((b) => {
        b.addEventListener("click", function (e) {
            e.stopPropagation();
            ultimoBotaoAcionado = b;
            if (b === btnHeader) {
                const navMenuEl = document.getElementById("nav-menu");
                const menuToggleEl = document.getElementById("menu-toggle");
                if (navMenuEl) navMenuEl.classList.remove("active");
                if (menuToggleEl) {
                    menuToggleEl.classList.remove("active");
                    menuToggleEl.setAttribute("aria-expanded", "false");
                }
            }
            const estaAberto = !panel.hidden && panel.style.display !== "none";
            togglePanel(!estaAberto, b);
        });
    });

   if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            togglePanel(false);
            if (ultimoBotaoAcionado) ultimoBotaoAcionado.focus();
        });
    }

    panel.addEventListener("click", function (e) {
        const modeBtn = e.target.closest("[data-acc-mode]");
        if (modeBtn) {
            acc.mode = modeBtn.dataset.accMode;
            applyAcc();
            return;
        }

        if (e.target.closest("#acc-font-inc")) {
            acc.font = Math.min(140, acc.font + 10);
            applyAcc();
        } else if (e.target.closest("#acc-font-dec")) {
            acc.font = Math.max(80, acc.font - 10);
            applyAcc();
        } else if (e.target.closest("#acc-font-rst")) {
            acc.font = 100;
            applyAcc();
        } else if (e.target.closest("#acc-links")) {
            acc.links = !acc.links;
            applyAcc();
        } else if (e.target.closest("#acc-motion")) {
            acc.motion = !acc.motion;
            applyAcc();
        } else if (e.target.closest("#acc-reset")) {
            acc = { ...defaults };
            applyAcc();
        }
    });

   document.addEventListener("click", function (e) {
        const clicouEmBotao = buttons.some((b) => b.contains(e.target));
        if (!panel.hidden && !panel.contains(e.target) && !clicouEmBotao) {
            togglePanel(false);
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !panel.hidden) {
            togglePanel(false);
            if (ultimoBotaoAcionado) ultimoBotaoAcionado.focus();
        }
    });

    togglePanel(false);
    applyAcc();
});