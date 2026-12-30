/* =================================
   01 / MOBILE MENU
================================= */

const menuButton =
    document.getElementById("menu-button");

const navLinks =
    document.getElementById("nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener(
        "click",
        () => {

            const isOpen =
                navLinks.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        }
    );

}


/* =================================
   02 / NAVIGATION LINKS
================================= */

const navigationLinks =
    document.querySelectorAll(
        ".nav-links a"
    );

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navigationLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

        if (navLinks) {

            navLinks.classList.remove("open");

        }

        if (menuButton) {

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

});


/* =================================
   03 / ACTIVE SECTION
================================= */

const sections =
    document.querySelectorAll(
        "main section[id]"
    );

if (
    sections.length &&
    "IntersectionObserver" in window
) {

    const sectionObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) {

                        return;

                    }

                    const currentId =
                        entry.target.id;

                    navigationLinks.forEach(link => {

                        const isCurrent =
                            link.getAttribute("href")
                            === "#" + currentId;

                        link.classList.toggle(
                            "active",
                            isCurrent
                        );

                    });

                });

            },

            {
                rootMargin:
                    "-20% 0px -55% 0px"
            }

        );

    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}


/* =================================
   04 / SKILLS ACCORDION
================================= */

const skillItems =
    document.querySelectorAll(".skill-item");

skillItems.forEach(item => {

    const trigger =
        item.querySelector(".skill-trigger");

    if (!trigger) return;

    trigger.addEventListener("click", () => {

        const wasOpen =
            item.classList.contains("open");

        skillItems.forEach(otherItem => {

            otherItem.classList.remove("open");

            const otherTrigger =
                otherItem.querySelector(
                    ".skill-trigger"
                );

            if (otherTrigger) {

                otherTrigger.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

        if (!wasOpen) {

            item.classList.add("open");

            trigger.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    });

});


/* =================================
   05 / PROJECT FILTERS
================================= */

const filterButtons =
    document.querySelectorAll(".filter-button");

const projectCards =
    document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter =
            button.dataset.filter;

        filterButtons.forEach(item => {

            item.classList.remove("active");

        });

        button.classList.add("active");

        projectCards.forEach(card => {

            const category =
                card.dataset.category;

            const shouldShow =
                selectedFilter === "all"
                || category === selectedFilter;

            card.hidden = !shouldShow;

        });

    });

});


/* =================================
   06 / SCROLL REVEAL
================================= */

const revealElements =
    document.querySelectorAll(

        ".section-heading, " +
        ".about-main, " +
        ".timeline, " +
        ".skill-item, " +
        ".project-card, " +
        ".experience-item, " +
        ".korea-text"

    );

const prefersReducedMotion =
    window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;

if (
    "IntersectionObserver" in window
    && !prefersReducedMotion
) {

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });

    const revealObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: .12
            }

        );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

}


/* =================================
   07 / GRADE COUNTERS
================================= */

const gradeCards =
    document.querySelectorAll(".grade-card");

const runningAnimations = new WeakMap();


function animateCounter(element) {

    const target =
        Number(element.dataset.target);

    if (!Number.isFinite(target)) {

        return;

    }

    const oldAnimation =
        runningAnimations.get(element);

    if (oldAnimation) {

        cancelAnimationFrame(oldAnimation);

    }

    if (prefersReducedMotion) {

        element.textContent =
            target.toFixed(2);

        return;

    }

    const duration = 1300;

    const startTime = performance.now();

    element.textContent = "0.00";


    function updateCounter(now) {

        const elapsed = now - startTime;

        const progress =
            Math.min(elapsed / duration, 1);

        const easedProgress =
            1 - Math.pow(1 - progress, 3);

        const currentValue =
            target * easedProgress;

        element.textContent =
            currentValue.toFixed(2);

        if (progress < 1) {

            const animationId =
                requestAnimationFrame(
                    updateCounter
                );

            runningAnimations.set(
                element,
                animationId
            );

        } else {

            element.textContent =
                target.toFixed(2);

            runningAnimations.delete(element);

        }

    }

    const animationId =
        requestAnimationFrame(updateCounter);

    runningAnimations.set(
        element,
        animationId
    );

}


/* =================================
   08 / START GRADE CARD ANIMATION
================================= */

function animateGradeCard(card) {

    const counter =
        card.querySelector(".counter");

    if (!counter) return;

    card.classList.remove("animate");

    void card.offsetWidth;

    card.classList.add("animate");

    animateCounter(counter);

}


gradeCards.forEach(card => {

    card.tabIndex = 0;

    card.addEventListener(

        "mouseenter",

        () => {

            animateGradeCard(card);

        }

    );

    card.addEventListener(

        "focus",

        () => {

            animateGradeCard(card);

        }

    );

});


/* =================================
   09 / COUNTER ON SCROLL
================================= */

if ("IntersectionObserver" in window) {

    const gradeObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateGradeCard(
                            entry.target
                        );

                        gradeObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: .45
            }

        );

    gradeCards.forEach(card => {

        gradeObserver.observe(card);

    });

}


/* =================================
   10 / LOGO TOUCH SUPPORT
================================= */

const brands =
    document.querySelectorAll(".brand");

brands.forEach(brand => {

    brand.addEventListener(

        "touchstart",

        () => {

            brand.classList.add("touched");

        },

        {
            passive: true
        }

    );

    brand.addEventListener(

        "touchend",

        () => {

            setTimeout(() => {

                brand.classList.remove("touched");

            }, 1200);

        },

        {
            passive: true
        }

    );

});