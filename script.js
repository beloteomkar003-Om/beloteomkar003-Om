
document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("primary-navigation");
    const backToTop = document.getElementById("back-to-top");
    const preloader = document.getElementById("preloader");
    const currentYear = document.getElementById("current-year");
    const header = document.querySelector(".site-header");

    const emailEnquiryButton =
        document.getElementById("email-enquiry-button");

    const emailEnquiryForm =
        document.getElementById("email-enquiry-form");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const scrollBehavior = reduceMotion ? "auto" : "smooth";

    // 1. Copyright year

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // 2. Preloader

    const hidePreloader = () => {
        if (preloader) {
            preloader.classList.add("hidden");
        }
    };

    if (document.readyState === "complete") {
        hidePreloader();
    } else {
        window.addEventListener("load", hidePreloader, {
            once: true
        });

        window.setTimeout(hidePreloader, 3500);
    }

    // 3. Mobile navigation

    const closeMenu = () => {
        if (!menuToggle || !navLinks) return;

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");

        navLinks.classList.remove("active");
        document.body.classList.remove("menu-open");
    };

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                menuToggle.getAttribute("aria-expanded") !== "true";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            navLinks.classList.toggle("active", isOpen);
            document.body.classList.toggle("menu-open", isOpen);

        });

        navLinks.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {

            const insideMenu = navLinks.contains(event.target);
            const insideToggle = menuToggle.contains(event.target);

            if (!insideMenu && !insideToggle) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 700) {
                closeMenu();
            }

        });

    }

    // 4. Smooth scrolling

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.querySelector(href);

            if (!target) return;

            event.preventDefault();

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const targetTop =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: scrollBehavior
            });

            history.pushState(null, "", href);

        });

    });

    // 5. Back to top and header effect

    const updateScrollUI = () => {

        const shouldShow = window.scrollY > 350;

        if (backToTop) {

            backToTop.classList.toggle("show", shouldShow);

            backToTop.setAttribute(
                "aria-hidden",
                String(!shouldShow)
            );

            backToTop.tabIndex = shouldShow ? 0 : -1;

        }

        if (header) {

            header.classList.toggle(
                "is-scrolled",
                window.scrollY > 10
            );

        }

    };

    window.addEventListener("scroll", updateScrollUI, {
        passive: true
    });

    updateScrollUI();

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: scrollBehavior
            });

        });

    }

    // 6. Scroll reveal animation

    const revealElements = document.querySelectorAll(
        ".about-heading, .about-copy, .stat-card, .skill-card, .project-card, .contact-panel"
    );

    if ("IntersectionObserver" in window && !reduceMotion) {

        revealElements.forEach(element => {
            element.classList.add("js-reveal");
        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }

    // 7. Active navigation link

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if ("IntersectionObserver" in window && sections.length) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const activeId = entry.target.id;

                    document.querySelectorAll(".nav-link").forEach(link => {

                        const isActive =
                            link.getAttribute("href") === `#${activeId}`;

                        link.classList.toggle("active", isActive);

                        if (isActive) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }

                    });

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }

    // 8. Email enquiry form

    if (emailEnquiryButton && emailEnquiryForm) {

        emailEnquiryButton.addEventListener("click", () => {

            const isOpening = emailEnquiryForm.hidden;

            emailEnquiryForm.hidden = !isOpening;

            emailEnquiryButton.setAttribute(
                "aria-expanded",
                String(isOpening)
            );

            emailEnquiryButton.setAttribute(
                "aria-label",
                isOpening ? "Close email enquiry form" : "Open email enquiry form"
            );

            if (isOpening) {

                emailEnquiryForm.scrollIntoView({
                    behavior: scrollBehavior,
                    block: "start"
                });

                const firstInput =
                    emailEnquiryForm.querySelector("input:not([type='hidden']):not([name='_honey'])");

                if (firstInput) {
                    firstInput.focus({ preventScroll: true });
                }

            } else {
                emailEnquiryButton.focus();
            }

        });

    }

    // 9. Welcome message

    console.log("Welcome to Om's Portfolio!");

});
