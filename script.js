
document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("primary-navigation");
    const backToTop = document.getElementById("back-to-top");
    const preloader = document.getElementById("preloader");
    const currentYear = document.getElementById("current-year");
    const header = document.querySelector(".site-header");


    // 1. Automatically update copyright year
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // 2. Website Preloader
    const hidePreloader = () => {
        if (preloader) {
            preloader.classList.add("hide");
        }
    };

    if (document.readyState === "complete") {
        hidePreloader();
    } else {
        window.addEventListener("load", hidePreloader, { once: true });

        // Fallback if loading takes too long
        window.setTimeout(hidePreloader, 3500);
    }


    // 3. Mobile Navigation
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

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            navLinks.classList.toggle("active", isOpen);

            document.body.classList.toggle("menu-open", isOpen);

        });


        // Close menu after clicking a navigation link
        navLinks.querySelectorAll('a[href^="#"]').forEach(link => {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when clicking outside
        document.addEventListener("click", (event) => {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });


        // Close menu using Escape key
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Reset menu when switching to desktop
        window.addEventListener("resize", () => {

            if (window.innerWidth > 700) {
                closeMenu();
            }

        });

    }


    // 4. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", (event) => {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.querySelector(href);

            if (!target) return;

            event.preventDefault();

            const headerHeight = header ? header.offsetHeight : 0;

            const targetTop =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth"
            });


            // Update URL without sudden jumping
            if (window.history && window.history.pushState) {

                window.history.pushState(null, "", href);

            }

        });

    });


    // 5. Back to Top Button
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


        // Header scroll effect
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
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth"
            });

        });

    }


    // 6. Scroll Reveal Animation
    const revealElements = document.querySelectorAll(
        ".about-heading, .about-copy, .stat-card, .skill-card, .project-card, .contact-panel"
    );

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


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


    // 7. Active Navigation Link
    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if ("IntersectionObserver" in window && sections.length) {

        const sectionObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const activeId = entry.target.id;

                    document.querySelectorAll(".nav-link").forEach(link => {

                        const isActive =
                            link.getAttribute("href") === `#${activeId}`;

                        link.classList.toggle("active", isActive);

                        if (isActive) {

                            link.setAttribute(
                                "aria-current",
                                "location"
                            );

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


    // 8. Welcome Message
    console.log("Welcome to Om's Portfolio!");

});


// EMAIL ENQUIRY FORM TOGGLE

const emailEnquiryButton = document.getElementById("email-enquiry-button");
const emailEnquiryForm = document.getElementById("email-enquiry-form");

if (emailEnquiryButton && emailEnquiryForm) {
    emailEnquiryButton.addEventListener("click", () => {
        const isHidden = emailEnquiryForm.hidden;

        emailEnquiryForm.hidden = !isHidden;
        emailEnquiryButton.setAttribute("aria-expanded", String(isHidden));

        if (isHidden) {
            emailEnquiryForm.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
}
