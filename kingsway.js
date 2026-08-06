 // ==========================================
// KINGSWAYLUXE BESPOKE JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // MOBILE MENU
    // ==========================

    const menuIcon = document.getElementById("menu-icon");
    const navbar = document.querySelector(".navbar");

    if (menuIcon && navbar) {

        menuIcon.addEventListener("click", () => {

            menuIcon.classList.toggle("bx-x");
            navbar.classList.toggle("active");

        });

        document.querySelectorAll(".navbar a").forEach(link => {

            link.addEventListener("click", () => {

                menuIcon.classList.remove("bx-x");
                navbar.classList.remove("active");

            });

        });

    }

    // ==========================
    // STICKY HEADER
    // ==========================

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (header) {

            header.classList.toggle("sticky", window.scrollY > 50);

        }

    });

    // ==========================
    // ACTIVE NAVIGATION
    // ==========================

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navbar a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

    // ==========================
    // SMOOTH SCROLL
    // ==========================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    // ==========================
    // PORTFOLIO FILTER
    // ==========================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-box");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            const filter = button.dataset.filter;

            portfolioItems.forEach(item => {

                if (filter === "all" || item.classList.contains(filter)) {

                    item.style.display = "block";

                } else {

                    item.style.display = "none";

                }

            });

        });

    });

    // ==========================
    // LOAD MORE
    // ==========================

    const loadMoreBtn = document.getElementById("loadMoreBtn");

    if (loadMoreBtn) {

        loadMoreBtn.addEventListener("click", () => {

            document.querySelectorAll(".portfolio-box.hidden").forEach(item => {

                item.classList.remove("hidden");
                item.style.display = "block";

            });

            loadMoreBtn.style.display = "none";

        });

    }
        // ==========================
    // CONTACT FORM TO WHATSAPP
    // ==========================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const service = document.getElementById("service").value;
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !phone || !service || !message) {

                alert("Please fill in all the fields.");
                return;

            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");
                return;

            }

            // Your WhatsApp Number (NO + SIGN)
            const whatsappNumber = "2348158819390";

            const whatsappMessage =
`Hello KingswayLuxe Bespoke,

Name: ${name}

Email: ${email}

Phone: ${phone}

Service: ${service}

Message:
${message}`;

            const whatsappURL =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

            window.location.href = whatsappURL;

        });

    }

    // ==========================
    // BACK TO TOP BUTTON
    // ==========================

    const topBtn = document.getElementById("topBtn");

    if (topBtn) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 300) {

                topBtn.style.display = "flex";

            } else {

                topBtn.style.display = "none";

            }

        });

        topBtn.addEventListener("click", () => {

            window.scrollTo({

                top: 0,
                behavior: "smooth"

            });

        });

    }

    // ==========================
    // LIGHTBOX
    // ==========================

    const portfolioImages = document.querySelectorAll(".portfolio-box img");

    portfolioImages.forEach(img => {

        img.addEventListener("click", () => {

            const overlay = document.createElement("div");

            overlay.style.position = "fixed";
            overlay.style.top = "0";
            overlay.style.left = "0";
            overlay.style.width = "100%";
            overlay.style.height = "100%";
            overlay.style.background = "rgba(0,0,0,.9)";
            overlay.style.display = "flex";
            overlay.style.justifyContent = "center";
            overlay.style.alignItems = "center";
            overlay.style.cursor = "pointer";
            overlay.style.zIndex = "9999";

            const image = document.createElement("img");

            image.src = img.src;
            image.style.maxWidth = "90%";
            image.style.maxHeight = "90%";
            image.style.borderRadius = "15px";

            overlay.appendChild(image);

            document.body.appendChild(overlay);

            overlay.addEventListener("click", () => {

                overlay.remove();

            });

        });

    });

});