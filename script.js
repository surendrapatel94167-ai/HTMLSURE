/* =========================================================
   Surendra Kumar Patel — Portfolio
   script.js
   ========================================================= */
(function ($) {
  "use strict";

  $(function () {

    /* ---------------------------------------------------
       1. Navbar: shrink on scroll
    --------------------------------------------------- */
    const $navbar = $("#mainNav");

    function handleNavbarScroll() {
      if ($(window).scrollTop() > 30) {
        $navbar.addClass("scrolled");
      } else {
        $navbar.removeClass("scrolled");
      }

      if ($(window).scrollTop() > 500) {
        $("#backToTop").addClass("visible");
      } else {
        $("#backToTop").removeClass("visible");
      }
    }

    $(window).on("scroll", handleNavbarScroll);
    handleNavbarScroll();

    /* ---------------------------------------------------
       2. Active nav link — based on current page filename
    --------------------------------------------------- */
    let currentPage = window.location.pathname.split("/").pop();
    if (currentPage === "") { currentPage = "index.html"; }

    $(".navbar-custom .nav-link").each(function () {
      const linkPage = $(this).attr("href");
      if (linkPage === currentPage) {
        $(this).addClass("active");
      }
    });

    // Collapse mobile menu after clicking a link
    $(".navbar-nav .nav-link, .navbar-nav .btn-hire").on("click", function () {
      const $collapse = $("#navMenu");
      if ($collapse.hasClass("show")) {
        bootstrap.Collapse.getOrCreateInstance($collapse[0]).hide();
      }
    });

    /* ---------------------------------------------------
       3. Back to top button
    --------------------------------------------------- */
    $("#backToTop").on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 500);
    });

    /* ---------------------------------------------------
       4. Scroll reveal animation (IntersectionObserver)
    --------------------------------------------------- */
    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    /* ---------------------------------------------------
       5. Animated skill progress bars (fill on view)
    --------------------------------------------------- */
    const skillFills = document.querySelectorAll(".skill-fill");
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            const width = target.getAttribute("data-width");
            target.style.width = width + "%";
            skillObserver.unobserve(target);
          }
        });
      },
      { threshold: 0.4 }
    );
    skillFills.forEach((el) => skillObserver.observe(el));

    /* ---------------------------------------------------
       6. Hero stat counters (count up once visible)
    --------------------------------------------------- */
    const counters = document.querySelectorAll(".stat-num[data-count]");
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute("data-count"), 10);
            const suffix = el.getAttribute("data-suffix") || "";
            let current = 0;
            const duration = 900;
            const stepTime = Math.max(Math.floor(duration / target), 20);
            const timer = setInterval(() => {
              current += 1;
              el.textContent = current + suffix;
              if (current >= target) {
                clearInterval(timer);
                el.textContent = target + suffix;
              }
            }, stepTime);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => counterObserver.observe(el));

    /* ---------------------------------------------------
       7. Resume download button (placeholder — no file yet)
    --------------------------------------------------- */
    $("#resumeBtn").on("click", function (e) {
      e.preventDefault();
      alert("Resume file is not attached yet. Please add your resume PDF and link it to this button (id=\"resumeBtn\").");
    });

    /* ---------------------------------------------------
       8. Contact form validation + placeholder submit
    --------------------------------------------------- */
    const $form = $("#contactForm");
    const $status = $("#formStatus");

    function validateField($field) {
      const el = $field[0];
      const isValid = el.checkValidity();
      $field.toggleClass("is-invalid", !isValid);
      return isValid;
    }

    $form.find("input, textarea").on("blur input", function () {
      validateField($(this));
    });

    $form.on("submit", function (e) {
      e.preventDefault();

      let formIsValid = true;
      $form.find("input, textarea").each(function () {
        if (!validateField($(this))) {
          formIsValid = false;
        }
      });

      if (!formIsValid) {
        $status.removeClass("success").addClass("error")
          .text("Please fix the highlighted fields before sending.");
        return;
      }

      // Placeholder submission handler.
      // No backend/email service is connected yet — this only simulates a submission.
      const $btn = $form.find("button[type='submit']");
      const originalHtml = $btn.html();
      $btn.prop("disabled", true).html('<i class="fa-solid fa-spinner fa-spin me-2"></i>Sending...');

      setTimeout(function () {
        $btn.prop("disabled", false).html(originalHtml);
        $status.removeClass("error").addClass("success")
          .text("Message ready — connect a backend/email service (e.g. Formspree, EmailJS) to actually deliver it.");
        $form[0].reset();
        $form.find(".is-invalid").removeClass("is-invalid");
      }, 900);
    });

  });
})(jQuery);
