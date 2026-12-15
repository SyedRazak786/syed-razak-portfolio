/* ============================================================
   Syed Razak — Portfolio interactions
   Nav, scroll-spy, reveal animations, progress bar, back-to-top,
   and a validated contact form backed by the existing Firestore
   "messages" collection, with an honest mailto fallback.
   ============================================================ */

(function () {
    "use strict";

    var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var CONTACT_EMAIL = "syedrazak773@gmail.com";

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    /* ---------- Mobile menu ---------- */
    var menuBtn = document.getElementById("menu-btn");
    var navLinks = document.getElementById("nav-links");

    function closeMenu() {
        if (!navLinks || !menuBtn) return;
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open navigation menu");
        var icon = menuBtn.querySelector("i");
        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", function () {
            var isOpen = navLinks.classList.toggle("open");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
            menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
            var icon = menuBtn.querySelector("i");
            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeMenu();
        });

        document.addEventListener("click", function (event) {
            if (navLinks.classList.contains("open") &&
                !navLinks.contains(event.target) &&
                !menuBtn.contains(event.target)) {
                closeMenu();
            }
        });
    }

    /* ---------- Scroll reveal (JS-gated so content shows without JS) ---------- */
    var revealEls = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && revealEls.length) {
        revealEls.forEach(function (el) { el.classList.add("reveal-init"); });
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        revealEls.forEach(function (el) { revealObserver.observe(el); });
    }

    /* ---------- Active navigation highlighting ---------- */
    var sections = document.querySelectorAll("main section[id]");
    var navAnchors = document.querySelectorAll(".nav-links a[href^='#']");
    if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var id = "#" + entry.target.id;
                    navAnchors.forEach(function (a) {
                        a.classList.toggle("active", a.getAttribute("href") === id);
                    });
                }
            });
        }, { rootMargin: "-40% 0px -55% 0px" });
        sections.forEach(function (section) { spy.observe(section); });
    }

    /* ---------- Progress bar, navbar shadow, back-to-top ---------- */
    var progressBar = document.getElementById("progress-bar");
    var navbar = document.getElementById("navbar");
    var backToTop = document.getElementById("back-to-top");
    var ticking = false;

    function onScroll() {
        var scrollTop = window.scrollY || document.documentElement.scrollTop;
        var scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar) {
            progressBar.style.width = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 + "%" : "0%";
        }
        if (navbar) {
            navbar.classList.toggle("scrolled", scrollTop > 10);
        }
        if (backToTop) {
            backToTop.classList.toggle("visible", scrollTop > 600);
        }
        ticking = false;
    }

    window.addEventListener("scroll", function () {
        if (!ticking) {
            window.requestAnimationFrame(onScroll);
            ticking = true;
        }
    }, { passive: true });
    onScroll();

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ---------- Contact form ---------- */
    var form = document.getElementById("contact-form");
    if (!form) return;

    var fields = {
        name: document.getElementById("name"),
        email: document.getElementById("email"),
        subject: document.getElementById("subject"),
        message: document.getElementById("messageText")
    };
    var sendBtn = document.getElementById("sendBtn");
    var status = document.getElementById("form-status");

    function setError(key, message) {
        var input = fields[key];
        if (!input) return;
        var wrapper = input.closest(".form-field");
        var errorEl = document.getElementById("error-" + (key === "message" ? "message" : key));
        if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
        if (errorEl) errorEl.textContent = message || "";
        if (message) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
    }

    function validateField(key) {
        var value = (fields[key].value || "").trim();
        if (!value) {
            setError(key, key === "message" ? "Please enter your message." : "This field is required.");
            return false;
        }
        if (key === "email" && !EMAIL_PATTERN.test(value)) {
            setError(key, "Please enter a valid email address.");
            return false;
        }
        if (key === "name" && value.length < 2) {
            setError(key, "Please enter your name.");
            return false;
        }
        if (key === "message" && value.length < 10) {
            setError(key, "Please write a little more (at least 10 characters).");
            return false;
        }
        setError(key, "");
        return true;
    }

    Object.keys(fields).forEach(function (key) {
        fields[key].addEventListener("blur", function () { validateField(key); });
        fields[key].addEventListener("input", function () {
            if (fields[key].closest(".form-field").classList.contains("has-error")) {
                validateField(key);
            }
        });
    });

    function setStatus(type, html) {
        if (!status) return;
        status.className = "form-status " + type;
        status.innerHTML = html;
    }

    function mailtoLink(name, email, subject, message) {
        var body = "Hi Syed,\n\n" + message + "\n\n— " + name + " (" + email + ")";
        return "mailto:" + CONTACT_EMAIL +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);
    }

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        var valid = ["name", "email", "subject", "message"].map(validateField).every(Boolean);
        if (!valid) {
            setStatus("error", "Please fix the highlighted fields and try again.");
            var firstInvalid = form.querySelector(".has-error input, .has-error textarea");
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        var name = fields.name.value.trim();
        var email = fields.email.value.trim();
        var subject = fields.subject.value.trim();
        var message = fields.message.value.trim();

        if (sendBtn) {
            sendBtn.disabled = true;
            sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending…';
        }

        try {
            /* Firebase is loaded lazily so the rest of the page keeps working
               (nav, animations, etc.) even if the CDN or config is unavailable. */
            var firebaseModule = await import("./firebase.js");
            var firestoreModule = await import(
                "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js"
            );
            await firestoreModule.addDoc(
                firestoreModule.collection(firebaseModule.db, "messages"),
                {
                    name: name,
                    email: email,
                    subject: subject,
                    message: message,
                    source: "portfolio-website",
                    createdAt: new Date()
                }
            );

            /* Success is only shown when Firestore actually accepted the write. */
            setStatus("success", "Thank you, " + escapeHtml(name) + " — your message has been sent. I'll get back to you soon.");
            form.reset();
        } catch (error) {
            /* No fake success: offer a pre-filled email in the visitor's mail app. */
            console.error("Message send failed:", error);
            var link = mailtoLink(name, email, subject, message);
            setStatus(
                "error",
                "Sorry, the message couldn't be sent from this page just now. " +
                "Please send it through your email app instead: " +
                '<a href="' + link + '">open a pre-filled email to ' + CONTACT_EMAIL + "</a>."
            );
        } finally {
            if (sendBtn) {
                sendBtn.disabled = false;
                sendBtn.innerHTML = '<i class="fas fa-paper-plane" aria-hidden="true"></i> Send Message';
            }
        }
    });

    function escapeHtml(text) {
        var div = document.createElement("div");
        div.textContent = text;
        return div.innerHTML;
    }
})();
