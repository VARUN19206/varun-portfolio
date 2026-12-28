/* jquery-functions.js : jQuery interactions */
$(function () {

  /* ---- Mobile navigation menu ---- */
  function setMenu(open) {
    $("#sidebar").toggleClass("open", open);
    $("#overlay").toggleClass("show", open);
    $("#menuBtn").attr("aria-expanded", open);
  }
  $("#menuBtn").on("click", function () { setMenu(!$("#sidebar").hasClass("open")); });
  $("#overlay, .sidebar nav a").on("click", function () { setMenu(false); });

  /* ---- Smooth scrolling ---- */
  $(".to-top").on("click", function (e) {
    e.preventDefault();
    $("html").css("scroll-behavior", "auto");
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

  /* ---- Fade cards in as they scroll into view ---- */
  $("html").addClass("js");
  function reveal() {
    var bottom = $(window).scrollTop() + $(window).height();
    $(".reveal").not(".visible").each(function () {
      if ($(this).offset().top < bottom - 20) $(this).addClass("visible");
    });
    /* Fill progress bars once they are on screen */
    $(".bar i").each(function () {
      if ($(this).offset().top < bottom) $(this).not(":animated").animate({ width: $(this).data("width") + "%" }, 900);
    });
  }
  $(window).on("scroll resize load", reveal);
  reveal();

  /* ---- Project "View Details" popup ---- */
  var $opener;
  $(".view-details").on("click", function () {
    var $card = $(this).closest(".project");
    $opener = $(this);
    $("#modalTitle").text($card.find("h2").text());
    $("#modalText").text($card.children("p").text());
    $("#modalList").html($card.find(".details").html());
    $("#modal").fadeIn(200);
    $(".modal-close").trigger("focus");
  });
  function closeModal() {
    if (!$("#modal").is(":visible")) return;
    $("#modal").fadeOut(200);
    $opener.trigger("focus");
  }
  $(".modal-close").on("click", closeModal);
  $("#modal").on("click", function (e) { if (e.target === this) closeModal(); });
  $(document).on("keydown", function (e) {
    if (e.key === "Escape") { closeModal(); setMenu(false); $("#searchResults").hide(); }
  });

  /* ---- Site search ---- */
  var pages = [
    ["Home", "index.html", "home varun"],
    ["About Me", "about.html", "about bio objective goals interests experience utest tester drawing basketball"],
    ["Education", "education.html", "education college pesitm puc sslc degree"],
    ["Skills", "skills.html", "skills java python spring boot flask mysql html css javascript git dsa data structures"],
    ["Projects", "projects.html", "projects smart campus hospital sbi ai banking ngo donation volunteer ev charge planner"],
    ["Certifications", "certifications.html", "certificates achievements nptel tata genai hackathon codebegin intellipaat"],
    ["Contact", "contact.html", "contact email phone linkedin github hackerrank leetcode message"]
  ];
  $("#search").on("input", function () {
    var q = $(this).val().trim().toLowerCase();
    var $list = $("#searchResults").empty();
    if (!q) return $list.hide();
    $.each(pages, function (i, p) {
      if ((p[0] + " " + p[2]).toLowerCase().indexOf(q) !== -1) {
        $list.append($("<li>").append($("<a>", { href: p[1], text: p[0] })));
      }
    });
    if (!$list.children().length) $list.append('<li class="none">No matches</li>');
    $list.show();
  }).on("keydown", function (e) {
    var first = $("#searchResults a").attr("href");
    if (e.key === "Enter" && first) window.location.href = first;
  });
  $(document).on("click", function (e) {
    if (!$(e.target).closest(".search").length) $("#searchResults").hide();
  });
});
