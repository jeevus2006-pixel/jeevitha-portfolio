$(function () {
  // 1. Highlight active page link in the navbar
  var pathSegments = window.location.pathname.split("/");
  var currentPage = pathSegments[pathSegments.length - 1] || "index.html";
  if (currentPage === "") {
    currentPage = "index.html";
  }

  $(".nav-link").each(function () {
    var href = $(this).attr("href");
    if (href === currentPage) {
      $(this).addClass("active").attr("aria-current", "page");
    } else {
      $(this).removeClass("active").removeAttr("aria-current");
    }
  });

  // 2. Mobile hamburger menu toggle
  var $navToggle = $("#navToggle");
  var $navLinks = $("#navLinks");

  $navToggle.on("click", function () {
    var isOpen = $navLinks.toggleClass("is-open").hasClass("is-open");
    $navToggle.attr("aria-expanded", isOpen ? "true" : "false");
  });

  $navLinks.on("click", ".nav-link", function () {
    if ($navLinks.hasClass("is-open")) {
      $navLinks.removeClass("is-open");
      $navToggle.attr("aria-expanded", "false");
    }
  });

  // 3. Smooth fade/slide reveal on page load and scroll
  function revealElements() {
    var viewportBottom = $(window).scrollTop() + $(window).height();
    $(".reveal-item").each(function (idx) {
      var $el = $(this);
      if ($el.hasClass("is-visible")) {
        return;
      }
      if ($el.offset().top < viewportBottom - 18) {
        setTimeout(function () {
          $el.addClass("is-visible");
        }, Math.min(idx * 65, 260));
      }
    });
  }

  revealElements();
  $(window).on("scroll resize", revealElements);

  // 4. Print / Save as PDF trigger
  $("#printPdfBtn").on("click", function () {
    window.print();
  });
});
