// Syed Razak portfolio — nav, scroll effects, reveal, contact form (mailto fallback).
(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile menu
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Navbar shadow + back-to-top visibility
  var navbar = document.getElementById("navbar");
  var backTop = document.getElementById("backToTop");
  function onScroll() {
    var y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 24);
    if (backTop) backTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (backTop) backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Active nav link highlighting
  var sections = document.querySelectorAll("main section[id]");
  var navAnchors = document.querySelectorAll(".nav-links a[href^='#']");
  if ("IntersectionObserver" in window && sections.length) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navAnchors.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { sectionObs.observe(s); });
  }

  // Scroll reveal
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Contact form — validated; opens the visitor's mail app (no backend configured).
  var form = document.getElementById("contactForm");
  if (form) {
    var status = document.getElementById("formStatus");
    var fields = {
      name: document.getElementById("cf-name"),
      email: document.getElementById("cf-email"),
      subject: document.getElementById("cf-subject"),
      message: document.getElementById("cf-message")
    };
    function setStatus(msg, kind) {
      status.textContent = msg;
      status.className = "form-status" + (kind ? " " + kind : "");
    }
    Object.keys(fields).forEach(function (key) {
      fields[key].addEventListener("input", function () { fields[key].classList.remove("invalid"); });
    });
    var submitBtn = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = fields.name.value.trim();
      var email = fields.email.value.trim();
      var subject = fields.subject.value.trim();
      var message = fields.message.value.trim();
      var invalid = null;
      if (!name) invalid = fields.name;
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) invalid = fields.email;
      else if (!subject) invalid = fields.subject;
      else if (message.length < 10) invalid = fields.message;

      if (invalid) {
        invalid.classList.add("invalid");
        invalid.focus();
        setStatus(
          invalid === fields.message
            ? "Please write a message of at least 10 characters."
            : "Please complete the highlighted field correctly.",
          "error"
        );
        return;
      }

      function mailtoFallback(note) {
        var body = "Hi Syed,\n\n" + message + "\n\n— " + name + " (" + email + ")";
        window.location.href =
          "mailto:syedrazak773@gmail.com?subject=" +
          encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        setStatus(note + " Opening your email app to send to syedrazak773@gmail.com instead.", "error");
      }

      // Primary path: save to Firestore (same "messages" collection as before).
      // If Firebase is unreachable or rules reject the write, fall back to mailto
      // rather than pretending the message was sent.
      if (submitBtn) { submitBtn.disabled = true; setStatus("Sending…", ""); }
      Promise.all([
        import("./js/firebase.js"),
        import("https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js")
      ]).then(function (mods) {
        var fs = mods[1];
        return fs.addDoc(fs.collection(mods[0].db, "messages"), {
          name: name, email: email, subject: subject, message: message, createdAt: new Date()
        });
      }).then(function () {
        setStatus("Message sent successfully. Thank you — I'll reply soon.", "ok");
        form.reset();
      }).catch(function () {
        mailtoFallback("Couldn't deliver via the contact form.");
      }).finally(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
    });
  }
})();
