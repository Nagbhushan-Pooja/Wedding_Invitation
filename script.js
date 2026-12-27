
document.addEventListener("DOMContentLoaded", () => {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const mobileNav = document.getElementById("mobile-nav");

    // Toggle mobile menu
    if (hamburgerBtn && mobileNav) {
        hamburgerBtn.addEventListener("click", () => {
            mobileNav.classList.toggle("open");
            hamburgerBtn.classList.toggle("open");
        });

        // Close mobile menu when a link is clicked
        const links = mobileNav.querySelectorAll("a");
        links.forEach(link => {
            link.addEventListener("click", () => {
                mobileNav.classList.remove("open");
                hamburgerBtn.classList.remove("open");
            });
        });

        // Close when clicking outside
        document.addEventListener("click", (e) => {
            if (
                !mobileNav.contains(e.target) &&
                !hamburgerBtn.contains(e.target) &&
                mobileNav.classList.contains("open")
            ) {
                mobileNav.classList.remove("open");
                hamburgerBtn.classList.remove("open");
            }
        });
    }

    // Interactive Countdown
    // Wedding Date: January 03, 2027
    const weddingDate = new Date(2027, 0, 3);

    // Update countdown every 1 second
    const updateCountdown = () => {
        // Compare calendar dates (ignore time of day)
        const now = new Date();
        const today = new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate()
        );

        const distance = weddingDate - today;
        const days = Math.round(distance / (1000 * 60 * 60 * 24));

        // Update all countdown elements (desktop and mobile)
        const countdownElements = document.querySelectorAll(".countdown");

        countdownElements.forEach(el => {
            if (distance > 0) {
                el.innerHTML = days + " DAYS TO GO!";
            } else if (distance === 0) {
                el.innerHTML = "TODAY IS THE DAY!";
            } else {
                el.innerHTML = "HAPPILY EVER AFTER BEGINS!";
            }
        });
    };

    // Run immediately and then update every second
    updateCountdown();
    const x = setInterval(updateCountdown, 1000);

    // Stop updating after the wedding date
    if (new Date() >= new Date(2027, 0, 4)) {
        clearInterval(x);
    }

    // Scroll Reveal Animation
    const fadeElements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));
});
